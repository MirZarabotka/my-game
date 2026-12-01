/* === ЧАСТИНА 1 з 6: Стилі === */
import * as THREE from 'three';
import { GLTFLoader } from './libs/GLTFLoader.js';
import { DRACOLoader } from './libs/DRACOLoader.js';
import { OrbitControls } from './libs/OrbitControls.js';
import { CATALOG } from './shop-catalog.js';

export function initShop3D(state) {
    const isIOS = Boolean(window.IS_IOS);
    document.querySelectorAll('link[rel="stylesheet"]').forEach(link => link.remove());

    const fixStyle = document.createElement('style');
    fixStyle.textContent = `
        * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Segoe UI', system-ui, sans-serif; user-select: none; }
        body { width: 100vw; height: 100vh; background: #0b1120; color: #f8fafc; display: flex; flex-direction: column; overflow: hidden; }
        .top-nav { display: flex; justify-content: space-between; align-items: center; padding: 8px 12px; background: #0f172a; border-bottom: 1px solid rgba(255,255,255,0.08); height: 48px; width: 100%; }
        .back-btn { text-decoration: none; background: #1e293b; color: #f8fafc; padding: 5px 12px; border-radius: 20px; font-size: 0.82rem; font-weight: 700; border: 1px solid rgba(255,255,255,0.12); }
        .coins-badge { background: rgba(234,179,8,0.15); color: #facc15; padding: 5px 12px; border-radius: 20px; border: 1px solid rgba(234,179,8,0.4); font-weight: 800; font-size: 0.88rem; }
        .preview-card { display: flex; gap: 8px; padding: 8px 10px; background: #111827; border-bottom: 1px solid rgba(255,255,255,0.08); height: 225px; width: 100%; overflow: hidden; }
        .viewport-box { position: relative; width: 145px; height: 100%; border-radius: 12px; overflow: hidden; background: radial-gradient(circle at 50% 35%, #1d4ed8 0%, #0f172a 75%); border: 1px solid rgba(56,189,248,0.25); flex-shrink: 0; }
        #canvas-container { width: 100%; height: 100%; cursor: grab; touch-action: none; }
        .swipe-hint { position: absolute; bottom: 5px; left: 50%; transform: translateX(-50%); background: rgba(15,23,42,0.75); color: #cbd5e1; padding: 2px 6px; border-radius: 6px; font-size: 0.62rem; pointer-events: none; white-space: nowrap; }
        .right-controls { flex: 1; min-width: 0; display: flex; flex-direction: column; justify-content: space-between; gap: 5px; overflow: hidden; }
        .tabs-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 5px; flex: 1; }
        .tab-btn { background: #1e293b; color: #cbd5e1; border: 1px solid rgba(255,255,255,0.08); border-radius: 8px; font-size: 0.72rem; font-weight: 700; cursor: pointer; padding: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .tab-btn.active { background: #22c55e; color: #052e16; border-color: #4ade80; }
        .selected-name { font-size: 0.74rem; font-weight: 700; color: #94a3b8; text-align: center; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .action-btn { width: 100%; padding: 8px; border-radius: 8px; border: none; font-weight: 800; font-size: 0.8rem; cursor: pointer; }
        .action-btn.equipped { background: #1e293b; color: #4ade80; border: 1px solid rgba(74,222,128,0.35); }
        .action-btn.equip { background: #22c55e; color: #052e16; }
        .action-btn.buy { background: #facc15; color: #422006; }
        .action-btn.no-coins { background: #334155; color: #94a3b8; }
        .items-scroll { flex: 1; width: 100%; overflow-y: auto; padding: 10px 12px 20px 12px; }
        .items-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(135px, 1fr)); gap: 10px; }
        .card { background: #131c31; border: 2px solid rgba(255,255,255,0.06); border-radius: 12px; padding: 10px; display: flex; flex-direction: column; align-items: center; text-align: center; cursor: pointer; }
        .card.equipped { border-color: #22c55e; background: rgba(34,197,94,0.08); }
        .card.inspecting { border-color: #38bdf8; background: rgba(56,189,248,0.1); }
        .card-icon { width: 44px; height: 44px; border-radius: 10px; margin-bottom: 6px; display: flex; align-items: center; justify-content: center; font-size: 1.25rem; border: 2px solid rgba(255,255,255,0.2); }
        .card-title { font-size: 0.8rem; font-weight: 800; color: #f8fafc; margin-bottom: 3px; }
        .card-desc { font-size: 0.66rem; color: #94a3b8; margin-bottom: 8px; min-height: 24px; }
        .card-btn { width: 100%; padding: 6px; border-radius: 8px; border: none; font-size: 0.74rem; font-weight: 800; cursor: pointer; }
        .card-btn.equipped-btn { background: #1e293b; color: #4ade80; }
        .card-btn.owned-btn { background: #334155; color: #f8fafc; }
        .card-btn.buy-btn { background: #facc15; color: #422006; }
        .number-panel { background: #131c31; padding: 12px; border-radius: 12px; }
        .number-panel h4 { font-size: 0.82rem; margin-bottom: 8px; color: #cbd5e1; }
        .num-colors { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 12px; }
        .num-color-dot { width: 30px; height: 30px; border-radius: 50%; border: 2px solid #fff; cursor: pointer; }
        .num-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(42px, 1fr)); gap: 6px; }
        .num-cell { background: #1e293b; color: #fff; border: 1px solid rgba(255,255,255,0.1); padding: 8px 0; border-radius: 8px; font-weight: 800; cursor: pointer; }
        .num-cell.selected { background: #22c55e; color: #052e16; }
        #toast { position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%) translateY(80px); background: #ef4444; color: white; padding: 8px 16px; border-radius: 20px; font-weight: 700; font-size: 0.82rem; transition: transform 0.3s; z-index: 100; white-space: nowrap; }
        #toast.show { transform: translateX(-50%) translateY(0); }
    `;
    document.head.appendChild(fixStyle);
/* === КІНЕЦЬ ЧАСТИНИ 1 з 6 === */
/* === ЧАСТИНА 2 з 6: Сцена, камера та світло === */
    const container = document.getElementById('canvas-container');
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(38, container.clientWidth / container.clientHeight, 0.1, 50);
    camera.position.set(0, 1.15, 3.0);

    const renderer = new THREE.WebGLRenderer({ antialias: !isIOS, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(isIOS ? 1 : Math.min(window.devicePixelRatio, 2));
    if (!isIOS) renderer.toneMapping = THREE.ACESFilmicToneMapping;
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 1.4));
    const dirLight = new THREE.DirectionalLight(0xffffff, 2.0);
    dirLight.position.set(2, 5, 4);
    scene.add(dirLight);
    const backLight = new THREE.DirectionalLight(0xffffff, 1.4);
    backLight.position.set(-2, 4, -4);
    scene.add(backLight);

    const turf = new THREE.Mesh(
        new THREE.CylinderGeometry(1.05, 1.1, 0.1, isIOS ? 20 : 32),
        new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.85 })
    );
    turf.position.y = -0.05;
    scene.add(turf);

    const ballMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.14, isIOS ? 16 : 24, isIOS ? 16 : 24),
        new THREE.MeshStandardMaterial({ roughness: 0.4 })
    );
    ballMesh.position.set(0.36, 0.14, 0.25);
    scene.add(ballMesh);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.enablePan = false;
    controls.minDistance = 1.6;
    controls.maxDistance = 4.2;
    controls.maxPolarAngle = Math.PI / 2 + 0.05;
    controls.target.set(0, 0.95, 0);
    controls.update();

    function walkModel(obj, callback) {
        if (!obj) return;
        callback(obj);
        if (Array.isArray(obj.children)) {
            for (const child of [...obj.children]) walkModel(child, callback);
        }
    }
/* === КІНЕЦЬ ЧАСТИНИ 2 з 6 === */
/* === ЧАСТИНА 3 з 6: Текстури та геометрія рукавиць === */
    const leftGloveHolder = new THREE.Group();
    const rightGloveHolder = new THREE.Group();
    leftGloveHolder.visible = true;
    rightGloveHolder.visible = true;

    let leftHandBone = null;
    let rightHandBone = null;
    let leftForeArmBone = null;
    let rightForeArmBone = null;
    let glovesLoaded = false;
    const gloveMaterials = [];

    function makeBrightDetailTexture(sourceTex) {
        if (!sourceTex || !sourceTex.image) return null;
        try {
            const img = sourceTex.image;
            const w = img.width || 512;
            const h = img.height || 512;
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, w, h);

            const imgData = ctx.getImageData(0, 0, w, h);
            const data = imgData.data;
            for (let i = 0; i < data.length; i += 4) {
                const lum = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
                const boosted = Math.min(255, Math.round((0.55 + lum * 0.45) * 255));
                data[i] = boosted;
                data[i + 1] = boosted;
                data[i + 2] = boosted;
            }
            ctx.putImageData(imgData, 0, 0);

            const cleanTex = new THREE.CanvasTexture(canvas);
            cleanTex.flipY = sourceTex.flipY;
            cleanTex.colorSpace = THREE.SRGBColorSpace;
            cleanTex.needsUpdate = true;
            return cleanTex;
        } catch (e) {
            return null;
        }
    }

    function extractSingleGlove(gloveScene, pickLeft) {
        gloveScene.updateMatrixWorld(true);
        const fullBox = new THREE.Box3().setFromObject(gloveScene);
        const midX = (fullBox.min.x + fullBox.max.x) * 0.5;
        const isSingle = (fullBox.max.x - fullBox.min.x) < (fullBox.max.y - fullBox.min.y) * 1.1;
        const meshGroup = new THREE.Group();

        gloveScene.traverse((node) => {
            if (!node.isMesh || !node.geometry) return;
            const geo = node.geometry.clone();
            geo.applyMatrix4(node.matrixWorld);

            if (!isSingle && geo.index) {
                const pos = geo.attributes.position;
                const idx = geo.index.array;
                const filtered = [];
                for (let i = 0; i < idx.length; i += 3) {
                    const cx = (pos.getX(idx[i]) + pos.getX(idx[i + 1]) + pos.getX(idx[i + 2])) / 3;
                    if (pickLeft ? cx < midX : cx >= midX) filtered.push(idx[i], idx[i + 1], idx[i + 2]);
                }
                if (filtered.length === 0) return;
                geo.setIndex(filtered);
            }

            geo.computeBoundingBox();
            const mats = Array.isArray(node.material) ? node.material : [node.material];
            const clonedMats = mats.map((m) => {
                const detailMap = makeBrightDetailTexture(m.map);
                const c = new THREE.MeshStandardMaterial({
                    map: detailMap, normalMap: m.normalMap || null,
                    roughness: 0.55, metalness: 0.05, side: THREE.DoubleSide
                });
                gloveMaterials.push(c);
                return c;
            });

            const mesh = new THREE.Mesh(geo, clonedMats.length === 1 ? clonedMats.at(0) : clonedMats);
            mesh.frustumCulled = false;
            meshGroup.add(mesh);
        });
/* === КІНЕЦЬ ЧАСТИНИ 3 з 6 === */
/* === ЧАСТИНА 4 з 6: Кріплення рукавиць на руки === */
        const box = new THREE.Box3().setFromObject(meshGroup);
        const size = new THREE.Vector3();
        box.getSize(size);

        const cuffThresholdY = box.min.y + size.y * 0.15;
        let minCuffX = Infinity, maxCuffX = -Infinity;
        let minCuffZ = Infinity, maxCuffZ = -Infinity;
        let foundCuff = false;

        meshGroup.traverse((m) => {
            if (!m.isMesh || !m.geometry) return;
            const pos = m.geometry.attributes.position;
            const idx = m.geometry.index;
            if (idx) {
                for (let i = 0; i < idx.count; i++) {
                    const vi = idx.getX(i);
                    const y = pos.getY(vi);
                    if (y <= cuffThresholdY) {
                        const x = pos.getX(vi);
                        const z = pos.getZ(vi);
                        if (x < minCuffX) minCuffX = x;
                        if (x > maxCuffX) maxCuffX = x;
                        if (z < minCuffZ) minCuffZ = z;
                        if (z > maxCuffZ) maxCuffZ = z;
                        foundCuff = true;
                    }
                }
            }
        });

        const center = new THREE.Vector3();
        box.getCenter(center);
        const pivotX = foundCuff ? (minCuffX + maxCuffX) * 0.5 : center.x;
        const pivotZ = foundCuff ? (minCuffZ + maxCuffZ) * 0.5 : center.z;

        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const norm = 1.0 / maxDim;

        meshGroup.scale.setScalar(norm);
        meshGroup.position.set(-pivotX * norm, -box.min.y * norm, -pivotZ * norm);

        const unit = new THREE.Group();
        unit.add(meshGroup);
        unit.rotation.y = pickLeft ? Math.PI : 0;
        return unit;
    }

    function attachToSleeveEnd(holder, foreArmBone, handBone) {
        const armBone = foreArmBone || (handBone && handBone.parent);
        if (!armBone) return;

        const wristPos = handBone ? handBone.position.clone() : new THREE.Vector3(0, 24, 0);
        const foreLen = wristPos.length() || 24;
        const dir = wristPos.length() > 0.001 ? wristPos.clone().normalize() : new THREE.Vector3(0, 1, 0);

        const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
        holder.quaternion.copy(q);

        const gloveSize = foreLen * 2.2;
        holder.scale.setScalar(gloveSize);
        holder.position.copy(wristPos).addScaledVector(dir, -gloveSize * 0.25);
        armBone.add(holder);
    }

    function mountGloveModel(gloveScene) {
        gloveMaterials.length = 0;
        const rightUnit = extractSingleGlove(gloveScene, false);
        const leftUnit = extractSingleGlove(gloveScene, true);

        rightGloveHolder.clear();
        leftGloveHolder.clear();
        rightGloveHolder.add(rightUnit);
        leftGloveHolder.add(leftUnit);

        attachToSleeveEnd(rightGloveHolder, rightForeArmBone, rightHandBone);
        attachToSleeveEnd(leftGloveHolder, leftForeArmBone, leftHandBone);
        glovesLoaded = true;
        updateAppearance();
    }
/* === КІНЕЦЬ ЧАСТИНИ 4 з 6 === */
/* === ЧАСТИНА 5 з 6: Номер на спині +35% та текстури форми === */
    let playerModel = null;
    let mixer = null;
    let shirtMeshRef = null;
    let backNumberOverlay = null;

    function createBackNumberTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 256;
        canvas.height = 256;
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, 256, 256);

        ctx.save();
        ctx.translate(128, 128);
        ctx.scale(0.72, 1.0);

        ctx.fillStyle = state.numColor || '#ffffff';
        ctx.strokeStyle = state.numColor === '#000000' ? '#ffffff' : '#000000';
        ctx.lineWidth = 10;
        ctx.font = '800 170px "Segoe UI", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.strokeText(String(state.number || '10'), 0, 0);
        ctx.fillText(String(state.number || '10'), 0, 0);
        ctx.restore();

        const tex = new THREE.CanvasTexture(canvas);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.wrapS = THREE.ClampToEdgeWrapping;
        tex.wrapT = THREE.ClampToEdgeWrapping;
        tex.needsUpdate = true;
        return tex;
    }

    function updateShirtBackNumberOverlay() {
        if (!shirtMeshRef || !shirtMeshRef.geometry) return;
        const numTex = createBackNumberTexture();

        if (backNumberOverlay && backNumberOverlay.material) {
            backNumberOverlay.material.map = numTex;
            backNumberOverlay.material.needsUpdate = true;
            return;
        }

        const srcGeo = shirtMeshRef.geometry;
        const backGeo = srcGeo.clone();
        const pos = backGeo.attributes.position;
        const norm = backGeo.attributes.normal;
        const index = backGeo.index;
        if (!pos || !norm || !index) return;

        const box = new THREE.Box3().setFromBufferAttribute(pos);
        const size = new THREE.Vector3();
        box.getSize(size);
        const center = new THREE.Vector3();
        box.getCenter(center);

        const polyMinX = center.x - size.x * 0.215;
        const polyMaxX = center.x + size.x * 0.215;
        const minX = center.x - size.x * 0.155;
        const maxX = center.x + size.x * 0.155;
        const minY = box.min.y + size.y * 0.395;
        const maxY = box.min.y + size.y * 0.825;

        const backIndices = [];
        const uvAttr = new THREE.BufferAttribute(new Float32Array(pos.count * 2), 2);

        for (let i = 0; i < pos.count; i++) {
            const u = 1.0 - (pos.getX(i) - minX) / (maxX - minX);
            const v = (pos.getY(i) - minY) / (maxY - minY);
            uvAttr.setXY(i, u, v);
        }
        backGeo.setAttribute('uv', uvAttr);

        for (let i = 0; i < index.count; i += 3) {
            const a = index.getX(i), b = index.getX(i + 1), c = index.getX(i + 2);
            const nz = (norm.getZ(a) + norm.getZ(b) + norm.getZ(c)) / 3;
            const cx = (pos.getX(a) + pos.getX(b) + pos.getX(c)) / 3;
            const cy = (pos.getY(a) + pos.getY(b) + pos.getY(c)) / 3;
            const cz = (pos.getZ(a) + pos.getZ(b) + pos.getZ(c)) / 3;

            if (nz < -0.35 && cz < center.z && cx >= polyMinX && cx <= polyMaxX && cy >= minY && cy <= maxY) {
                backIndices.push(a, b, c);
            }
        }

        if (backIndices.length > 0) {
            backGeo.setIndex(backIndices);
            const decalMat = new THREE.MeshStandardMaterial({
                map: numTex, transparent: true, roughness: 0.7,
                depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4
            });

            if (shirtMeshRef.isSkinnedMesh && shirtMeshRef.skeleton) {
                backNumberOverlay = new THREE.SkinnedMesh(backGeo, decalMat);
                backNumberOverlay.bind(shirtMeshRef.skeleton, shirtMeshRef.bindMatrix);
            } else {
                backNumberOverlay = new THREE.Mesh(backGeo, decalMat);
            }
            shirtMeshRef.parent.add(backNumberOverlay);
        }
    }
/* === КІНЕЦЬ ЧАСТИНИ 5 з 6 === */
/* === ЧАСТИНА 6.1 з 6: Текстури форми по 3D-геометрії футболки === */
    function buildGeometryJerseyColors(geo, jersey) {
        const pos = geo.attributes.position;
        if (!pos) return;
        const box = new THREE.Box3().setFromBufferAttribute(pos);
        const size = new THREE.Vector3();
        box.getSize(size);
        const center = new THREE.Vector3();
        box.getCenter(center);

        const c1 = new THREE.Color(jersey.c1);
        const c2 = new THREE.Color(jersey.c2);
        const colors = new Float32Array(pos.count * 3);

        for (let i = 0; i < pos.count; i++) {
            const x = pos.getX(i);
            const y = pos.getY(i);
            const nx = (x - center.x) / (size.x * 0.5 || 1); // -1 (лівий рукав) .. 0 (центр) .. +1 (правий рукав)
            const ny = (y - box.min.y) / (size.y || 1);       // 0 (низ) .. 1 (плечі/комір)

            let useC2 = false;
            const p = jersey.pattern;

            if (p === 'stripes') {
                useC2 = Math.floor((nx + 1.2) * 7.5) % 2 === 1;
            } else if (p === 'hoops') {
                useC2 = Math.floor(ny * 10) % 2 === 1;
            } else if (p === 'sleeves') {
                useC2 = Math.abs(nx) > 0.46;
            } else if (p === 'centerBand') {
                useC2 = Math.abs(nx) < 0.16;
            } else if (p === 'chestBand') {
                useC2 = ny > 0.42 && ny < 0.68;
            } else if (p === 'sash') {
                const diag = (ny - 0.52) - nx * 0.65;
                useC2 = Math.abs(diag) < 0.13;
            } else if (p === 'half') {
                useC2 = jersey.id === 'j14' ? (ny - 0.5 > nx * 0.45) : (nx >= 0);
            }

            const col = useC2 ? c2 : c1;
            colors[i * 3] = col.r;
            colors[i * 3 + 1] = col.g;
            colors[i * 3 + 2] = col.b;
        }

        geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    }

    function createBallTexture(c1, c2) {
        const canvas = document.createElement('canvas');
        canvas.width = 256;
        canvas.height = 128;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = c1;
        ctx.fillRect(0, 0, 256, 128);
        ctx.fillStyle = c2;
        for (let x = 16; x < 256; x += 48) {
            for (let y = 20; y < 128; y += 44) {
                ctx.beginPath(); ctx.arc(x, y, 13, 0, Math.PI * 2); ctx.fill();
            }
        }
        const tex = new THREE.CanvasTexture(canvas);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.needsUpdate = true;
        return tex;
    }

    function updateAppearance() {
        const jersey = CATALOG.jerseys.find(x => x.id === state.preview.jerseys) || CATALOG.jerseys.at(0);
        const shortItem = CATALOG.shorts.find(x => x.id === state.preview.shorts) || CATALOG.shorts.at(0);
        const bootItem = CATALOG.boots.find(x => x.id === state.preview.boots) || CATALOG.boots.at(0);
        const gloveItem = CATALOG.gloves.find(x => x.id === state.preview.gloves) || CATALOG.gloves.at(0);
        const ballItem = CATALOG.balls.find(x => x.id === state.preview.balls) || CATALOG.balls.at(0);

        leftGloveHolder.visible = glovesLoaded;
        rightGloveHolder.visible = glovesLoaded;

        const cleanColor = new THREE.Color(gloveItem.c1);
        gloveMaterials.forEach((m) => { m.color.copy(cleanColor); m.needsUpdate = true; });

        ballMesh.material.map = createBallTexture(ballItem.c1, ballItem.c2);
        ballMesh.material.needsUpdate = true;

        if (!playerModel) return;

        walkModel(playerModel, (child) => {
            if (!child.isMesh || !child.material) return;
            const name = (child.name || '').toLowerCase();

            if (name.includes('shirt') || name.includes('top') || name.includes('jersey') || name.includes('torso')) {
                buildGeometryJerseyColors(child.geometry, jersey);
                child.material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7 });
                shirtMeshRef = child;
            } else if (name.includes('short') || name.includes('pant')) {
                child.material = new THREE.MeshStandardMaterial({ color: shortItem.c1, roughness: 0.75 });
            } else if (name.includes('shoe') || name.includes('boot')) {
                child.material = new THREE.MeshStandardMaterial({ color: bootItem.c1, roughness: 0.4 });
            } else if (Array.isArray(child.material)) {
                child.material = child.material.map((m, idx) => {
                    const mName = (m.name || '').toLowerCase();
                    if (mName.includes('shirt') || mName.includes('top') || idx === 1) {
                        buildGeometryJerseyColors(child.geometry, jersey);
                        shirtMeshRef = child;
                        return new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7 });
                    }
                    if (mName.includes('short') || idx === 2) return new THREE.MeshStandardMaterial({ color: shortItem.c1, roughness: 0.75 });
                    if (mName.includes('shoe') || mName.includes('boot') || idx === 3) return new THREE.MeshStandardMaterial({ color: bootItem.c1, roughness: 0.4 });
                    return m;
                });
            }
        });

        updateShirtBackNumberOverlay();
    }
/* === КІНЕЦЬ ЧАСТИНИ 6.1 з 6 === */
/* === ЧАСТИНА 6.2 з 6: Завантаження моделей та цикл анімації === */
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('./libs/');
    const loader = new GLTFLoader();
    loader.setDRACOLoader(dracoLoader);

    loader.load('player.glb?v=shop', (gltf) => {
        playerModel = gltf.scene || (gltf.scenes && gltf.scenes.at(0));
        if (!playerModel) return;

        walkModel(playerModel, (child) => {
            if (child.isBone && child.name) {
                const n = child.name.toLowerCase();
                if (n.includes('forearm') && n.includes('left')) leftForeArmBone = child;
                if (n.includes('forearm') && n.includes('right')) rightForeArmBone = child;

                if (n.includes('hand') && n.includes('left') && !n.includes('middle') && !n.includes('index') && !n.includes('ring') && !n.includes('pinky') && !n.includes('thumb')) {
                    leftHandBone = child;
                }
                if (n.includes('hand') && n.includes('right') && !n.includes('middle') && !n.includes('index') && !n.includes('ring') && !n.includes('pinky') && !n.includes('thumb')) {
                    rightHandBone = child;
                }
            }
        });

        scene.add(playerModel);

        loader.load(
            './glove.glb?v=3',
            (gloveGltf) => {
                try {
                    const gScene = gloveGltf.scene || (gloveGltf.scenes && gloveGltf.scenes.at(0));
                    if (gScene) mountGloveModel(gScene);
                } catch (e) {
                    console.error('Помилка обробки мешу рукавиць:', e);
                }
            }
        );

        updateAppearance();

        const firstAnim = gltf.animations && gltf.animations.at(0);
        if (firstAnim) {
            mixer = new THREE.AnimationMixer(playerModel);
            mixer.clipAction(firstAnim).play();
        }
    });

    window.addEventListener('resize', () => {
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });

    let lastTime = performance.now();
    function animate(now) {
        requestAnimationFrame(animate);
        const dt = (now - lastTime) * 0.001;
        lastTime = now;

        if (mixer) mixer.update(dt);
        if (glovesLoaded) {
            if (leftHandBone) leftHandBone.scale.setScalar(0.0001);
            if (rightHandBone) rightHandBone.scale.setScalar(0.0001);
        }

        ballMesh.rotation.y += 0.01;
        controls.update();
        renderer.render(scene, camera);
    }
    requestAnimationFrame(animate);

    return {
        updateAppearance,
        faceBack: () => {
            camera.position.set(0, 1.25, -3.0);
            controls.update();
        }
    };
}
/* === КІНЕЦЬ ЧАСТИНИ 6.2 з 6 === */
