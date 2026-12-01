/* ╔══════════════════════════════════════════════════════════════╗ */
/* ║                    ПОЧАТОК ЧАСТИНИ 1 з 5                     ║ */
/* ║        shop-3d.js (1/5): Стилі та ініціалізація 3D-сцени     ║ */
/* ╚══════════════════════════════════════════════════════════════╝ */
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
        .header-stats { display: flex; align-items: center; gap: 8px; font-size: 0.85rem; font-weight: 700; }
        .coins-badge { background: rgba(234,179,8,0.15); color: #facc15; padding: 5px 12px; border-radius: 20px; border: 1px solid rgba(234,179,8,0.4); font-weight: 800; font-size: 0.88rem; }
        .preview-card { display: flex; gap: 8px; padding: 8px 10px; background: #111827; border-bottom: 1px solid rgba(255,255,255,0.08); height: 245px; width: 100%; overflow: hidden; }
        .viewport-box { position: relative; width: 145px; height: 100%; border-radius: 12px; overflow: hidden; background: radial-gradient(circle at 50% 35%, #1d4ed8 0%, #0f172a 75%); border: 1px solid rgba(56,189,248,0.25); flex-shrink: 0; }
        #canvas-container { width: 100%; height: 100%; cursor: grab; touch-action: none; }
        .swipe-hint { position: absolute; bottom: 5px; left: 50%; transform: translateX(-50%); background: rgba(15,23,42,0.75); color: #cbd5e1; padding: 2px 6px; border-radius: 6px; font-size: 0.62rem; pointer-events: none; white-space: nowrap; }
        .right-controls { flex: 1; min-width: 0; display: flex; flex-direction: column; justify-content: space-between; gap: 5px; overflow: hidden; }
        .tabs-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 4px; flex: 1; }
        .tab-btn { background: #1e293b; color: #cbd5e1; border: 1px solid rgba(255,255,255,0.08); border-radius: 8px; font-size: 0.71rem; font-weight: 700; cursor: pointer; padding: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .tab-btn.active { background: #22c55e; color: #052e16; border-color: #4ade80; }
        .selected-bar { display: flex; flex-direction: column; gap: 4px; }
        .selected-name { font-size: 0.74rem; font-weight: 700; color: #94a3b8; text-align: center; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .action-btn { width: 100%; padding: 7px; border-radius: 8px; border: none; font-weight: 800; font-size: 0.8rem; cursor: pointer; }
        .action-btn.equipped { background: #1e293b; color: #4ade80; border: 1px solid rgba(74,222,128,0.35); }
        .action-btn.equip { background: #22c55e; color: #052e16; }
        .action-btn.buy { background: #facc15; color: #422006; }
        .action-btn.no-coins { background: #334155; color: #94a3b8; }
        .items-scroll { flex: 1; width: 100%; overflow-y: auto; padding: 10px 12px 24px 12px; }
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
        .number-panel h4 { font-size: 0.82rem; margin: 10px 0 8px; color: #cbd5e1; }
        .number-panel h4:first-child { margin-top: 0; }
        .num-colors { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 10px; }
        .num-color-dot { width: 30px; height: 30px; border-radius: 50%; border: 2px solid #fff; cursor: pointer; }
        .num-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(42px, 1fr)); gap: 6px; }
        .num-cell { background: #1e293b; color: #fff; border: 1px solid rgba(255,255,255,0.1); padding: 8px 0; border-radius: 8px; font-weight: 800; cursor: pointer; }
        .num-cell.selected { background: #22c55e; color: #052e16; }
        #toast { position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%) translateY(80px); background: #ef4444; color: white; padding: 8px 16px; border-radius: 20px; font-weight: 700; font-size: 0.82rem; transition: transform 0.3s; z-index: 100; white-space: nowrap; }
        #toast.show { transform: translateX(-50%) translateY(0); }
    `;
    document.head.appendChild(fixStyle);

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
    controls.minDistance = 1.1;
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
/* ╔══════════════════════════════════════════════════════════════╗ */
/* ║                     КІНЕЦЬ ЧАСТИНИ 1 з 5                     ║ */
/* ╚══════════════════════════════════════════════════════════════╝ */
/* ╔══════════════════════════════════════════════════════════════╗ */
/* ║                    ПОЧАТОК ЧАСТИНИ 2 з 5                     ║ */
/* ║       shop-3d.js (2/5): Воротарські рукавиці та кріплення    ║ */
/* ╚══════════════════════════════════════════════════════════════╝ */
    const leftGloveHolder = new THREE.Group();
    const rightGloveHolder = new THREE.Group();
    leftGloveHolder.visible = true;
    rightGloveHolder.visible = true;

    let leftHandBone = null;
    let rightHandBone = null;
    let leftForeArmBone = null;
    let rightForeArmBone = null;
    let headBone = null;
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
                    if (pickLeft ? cx < midX : cx >= midX) {
                        filtered.push(idx[i], idx[i + 1], idx[i + 2]);
                    }
                }
                if (filtered.length === 0) return;
                geo.setIndex(filtered);
            }

            geo.computeBoundingBox();
            const mats = Array.isArray(node.material) ? node.material : [node.material];
            const clonedMats = mats.map((m) => {
                const detailMap = makeBrightDetailTexture(m.map);
                const c = new THREE.MeshStandardMaterial({
                    map: detailMap,
                    normalMap: m.normalMap || null,
                    roughness: 0.55,
                    metalness: 0.05,
                    side: THREE.DoubleSide
                });
                gloveMaterials.push(c);
                return c;
            });

            const mesh = new THREE.Mesh(geo, clonedMats.length === 1 ? clonedMats.at(0) : clonedMats);
            mesh.frustumCulled = false;
            meshGroup.add(mesh);
        });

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
/* ╔══════════════════════════════════════════════════════════════╗ */
/* ║                     КІНЕЦЬ ЧАСТИНИ 2 з 5                     ║ */
/* ╚══════════════════════════════════════════════════════════════╝ */
/* ╔══════════════════════════════════════════════════════════════╗ */
/* ║                   ПОЧАТОК ЧАСТИНИ 3.1 з 5                    ║ */
/* ║     shop-3d.js (3.1/5): Пасма волосся та побудова зачісок    ║ */
/* ╚══════════════════════════════════════════════════════════════╝ */
    let playerModel = null;
    let mixer = null;
    let shirtMeshRef = null;
    let backNumberOverlay = null;
    const defaultHairMeshes = [];

    const headCustomHolder = new THREE.Group();
    const hairGroup = new THREE.Group();
    const eyesGroup = new THREE.Group();
    const beardGroup = new THREE.Group();
    const noseGroup = new THREE.Group();
    headCustomHolder.add(hairGroup, eyesGroup, beardGroup, noseGroup);

    function createHairStrandsTexture(baseHex) {
        const c = document.createElement('canvas');
        c.width = 128; c.height = 128;
        const ctx = c.getContext('2d');
        ctx.fillStyle = baseHex;
        ctx.fillRect(0, 0, 128, 128);
        for (let x = 0; x < 128; x += 3) {
            ctx.fillStyle = (x % 6 === 0) ? 'rgba(0,0,0,0.32)' : 'rgba(255,255,255,0.14)';
            ctx.fillRect(x, 0, 1.5, 128);
        }
        const tex = new THREE.CanvasTexture(c);
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(3, 2);
        tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
    }

    function rebuildHeadCustomizations() {
        hairGroup.clear();
        eyesGroup.clear();
        beardGroup.clear();
        noseGroup.clear();

        const hairHex = state.hairColor || '#141414';
        const hairCol = new THREE.Color(hairHex);
        const skinCol = new THREE.Color(state.skinTone || '#f5cbb0');
        const eyeCol = new THREE.Color(state.eyeColor || '#4a2e16');

        const strandTex = createHairStrandsTexture(hairHex);
        const hairMat = new THREE.MeshStandardMaterial({ map: strandTex, roughness: 0.85 });
        const skinMat = new THREE.MeshStandardMaterial({ color: skinCol, roughness: 0.65 });

        const hStyle = state.hairStyle || 'hs_default';
        defaultHairMeshes.forEach(m => {
            m.visible = (hStyle === 'hs_default');
            if (hStyle === 'hs_default' && m.material) {
                if (Array.isArray(m.material)) m.material.forEach(mat => { if (mat.color) mat.color.copy(hairCol); });
                else if (m.material.color) m.material.color.copy(hairCol);
            }
        });

        // Центруємо пасма точно по черепу (y: 12..19.5, z: +0.8)
        if (hStyle === 'hs_buzz') {
            for (let i = -4; i <= 4; i++) {
                const lock = new THREE.Mesh(new THREE.BoxGeometry(1.45, 1.25, 11.2), hairMat);
                const xOff = i * 1.55;
                const drop = Math.abs(i) * 0.42;
                lock.position.set(xOff, 18.8 - drop, 0.4);
                lock.rotation.x = 0.08;
                lock.rotation.z = -i * 0.14;
                hairGroup.add(lock);
            }
            const backHair = new THREE.Mesh(new THREE.BoxGeometry(11.5, 6.2, 2.2), hairMat);
            backHair.position.set(0, 14.5, -5.8);
            hairGroup.add(backHair);
        } else if (hStyle === 'hs_mohawk') {
            for (let i = 0; i < 8; i++) {
                const spike = new THREE.Mesh(new THREE.ConeGeometry(1.5, 4.6, 6), hairMat);
                const t = i / 7;
                const ang = -0.45 + t * 1.55;
                spike.position.set(0, 13.8 + Math.cos(ang) * 7.2, 1.2 + Math.sin(ang) * -7.8 + 3.2);
                spike.rotation.x = -ang * 0.85;
                hairGroup.add(spike);
            }
        } else if (hStyle === 'hs_topknot') {
            for (let i = -4; i <= 4; i++) {
                const strand = new THREE.Mesh(new THREE.BoxGeometry(1.55, 1.3, 11.5), hairMat);
                const drop = Math.abs(i) * 0.42;
                strand.position.set(i * 1.55, 18.6 - drop, 0.2);
                strand.rotation.x = -0.14;
                strand.rotation.z = -i * 0.14;
                hairGroup.add(strand);
            }
            const bun = new THREE.Mesh(new THREE.SphereGeometry(2.8, 14, 12), hairMat);
            bun.scale.set(0.95, 1.1, 1.35);
            bun.position.set(0, 19.6, -6.4);
            hairGroup.add(bun);
        } else if (hStyle === 'hs_afro') {
            for (let ring = 0; ring < 3; ring++) {
                const count = 12 - ring * 2;
                const r = 8.4 - ring * 2.1;
                const y = 14.8 + ring * 2.3;
                for (let j = 0; j < count; j++) {
                    const a = (j / count) * Math.PI * 2;
                    if (ring === 0 && Math.sin(a) > 0.35) continue;
                    const curl = new THREE.Mesh(new THREE.DodecahedronGeometry(2.5, 0), hairMat);
                    curl.position.set(Math.cos(a) * r, y, Math.sin(a) * r + 0.4);
                    hairGroup.add(curl);
                }
            }
        }
/* ╔══════════════════════════════════════════════════════════════╗ */
/* ║                    КІНЕЦЬ ЧАСТИНИ 3.1 з 5                    ║ */
/* ╚══════════════════════════════════════════════════════════════╝ */
/* ╔══════════════════════════════════════════════════════════════╗ */
/* ║                   ПОЧАТОК ЧАСТИНИ 3.2 з 5                    ║ */
/* ║   shop-3d.js (3.2/5): Очі, борода, ніс та номер на спині     ║ */
/* ╚══════════════════════════════════════════════════════════════╝ */
        const scleraMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25 });
        const irisMat = new THREE.MeshStandardMaterial({ color: eyeCol, roughness: 0.3 });
        const pupilMat = new THREE.MeshBasicMaterial({ color: 0x050505 });

        [-2.75, 2.75].forEach((ex) => {
            const eyeWrap = new THREE.Group();
            eyeWrap.position.set(ex, 12.6, 8.8);

            const sclera = new THREE.Mesh(new THREE.SphereGeometry(1.1, 14, 12), scleraMat);
            sclera.scale.set(1.15, 0.78, 0.55);

            const iris = new THREE.Mesh(new THREE.CircleGeometry(0.58, 16), irisMat);
            iris.position.set(0, 0, 0.62);

            const pupil = new THREE.Mesh(new THREE.CircleGeometry(0.28, 14), pupilMat);
            pupil.position.set(0, 0, 0.64);

            const brow = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.58, 0.65), hairMat);
            brow.position.set(ex > 0 ? -0.1 : 0.1, 1.3, 0.45);
            brow.rotation.z = ex > 0 ? -0.08 : 0.08;

            eyeWrap.add(sclera, iris, pupil, brow);
            eyesGroup.add(eyeWrap);
        });

        const bStyle = state.beardStyle || 'bs_none';
        if (bStyle === 'bs_goatee') {
            const stache = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.9, 1.4), hairMat);
            stache.position.set(0, 8.3, 9.2);
            const chin = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.5, 1.8), hairMat);
            chin.position.set(0, 5.8, 8.8);
            beardGroup.add(stache, chin);
        } else if (bStyle === 'bs_short') {
            const chin = new THREE.Mesh(new THREE.BoxGeometry(6.2, 2.5, 2.5), hairMat);
            chin.position.set(0, 6.0, 8.1);
            const leftJaw = new THREE.Mesh(new THREE.BoxGeometry(1.2, 3.8, 5.2), hairMat);
            leftJaw.position.set(-6.1, 8.1, 5.2);
            leftJaw.rotation.y = 0.25;
            const rightJaw = new THREE.Mesh(new THREE.BoxGeometry(1.2, 3.8, 5.2), hairMat);
            rightJaw.position.set(6.1, 8.1, 5.2);
            rightJaw.rotation.y = -0.25;
            const stache = new THREE.Mesh(new THREE.BoxGeometry(5.0, 0.9, 1.4), hairMat);
            stache.position.set(0, 8.3, 9.2);
            beardGroup.add(chin, leftJaw, rightJaw, stache);
        } else if (bStyle === 'bs_full') {
            const chin = new THREE.Mesh(new THREE.DodecahedronGeometry(3.7, 0), hairMat);
            chin.scale.set(1.25, 1.05, 0.88);
            chin.position.set(0, 5.7, 7.9);
            const leftJaw = new THREE.Mesh(new THREE.BoxGeometry(1.5, 4.6, 5.6), hairMat);
            leftJaw.position.set(-6.2, 8.0, 5.1);
            leftJaw.rotation.y = 0.25;
            const rightJaw = new THREE.Mesh(new THREE.BoxGeometry(1.5, 4.6, 5.6), hairMat);
            rightJaw.position.set(6.2, 8.0, 5.1);
            rightJaw.rotation.y = -0.25;
            const stache = new THREE.Mesh(new THREE.BoxGeometry(5.4, 1.1, 1.5), hairMat);
            stache.position.set(0, 8.3, 9.3);
            beardGroup.add(chin, leftJaw, rightJaw, stache);
        } else if (bStyle === 'bs_mustache') {
            const stache = new THREE.Mesh(new THREE.BoxGeometry(5.4, 1.05, 1.4), hairMat);
            stache.position.set(0, 8.3, 9.3);
            beardGroup.add(stache);
        }

        const nStyle = state.noseStyle || 'ns_classic';
        if (nStyle === 'ns_sharp') {
            const nose = new THREE.Mesh(new THREE.ConeGeometry(1.1, 3.3, 5), skinMat);
            nose.position.set(0, 10.6, 9.8);
            nose.rotation.x = 0.35;
            noseGroup.add(nose);
        } else if (nStyle === 'ns_wide') {
            const nose = new THREE.Mesh(new THREE.SphereGeometry(1.4, 12, 10), skinMat);
            nose.scale.set(1.25, 0.9, 1.05);
            nose.position.set(0, 10.2, 9.6);
            noseGroup.add(nose);
        } else {
            const nose = new THREE.Mesh(new THREE.ConeGeometry(1.15, 2.9, 8), skinMat);
            nose.position.set(0, 10.4, 9.6);
            nose.rotation.x = 0.25;
            noseGroup.add(nose);
        }
    }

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
                map: numTex,
                transparent: true,
                roughness: 0.7,
                depthWrite: false,
                polygonOffset: true,
                polygonOffsetFactor: -4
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
/* ╔══════════════════════════════════════════════════════════════╗ */
/* ║                    КІНЕЦЬ ЧАСТИНИ 3.2 з 5                    ║ */
/* ╚══════════════════════════════════════════════════════════════╝ */
/* ╔══════════════════════════════════════════════════════════════╗ */
/* ║                    ПОЧАТОК ЧАСТИНИ 4 з 5                     ║ */
/* ║   shop-3d.js (4/5): Текстури форми та оновлення моделі       ║ */
/* ╚══════════════════════════════════════════════════════════════╝ */
    function createJerseyTexture(jersey) {
        const size = isIOS ? 256 : 512;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (isIOS) ctx.scale(0.5, 0.5);

        ctx.fillStyle = jersey.c1;
        ctx.fillRect(0, 0, 512, 512);

        ctx.fillStyle = jersey.c2;
        if (jersey.pattern === 'stripes') {
            for (let x = 0; x < 512; x += 44) ctx.fillRect(x, 0, 22, 512);
        } else if (jersey.pattern === 'hoops') {
            for (let y = 0; y < 512; y += 44) ctx.fillRect(0, y, 512, 22);
        } else if (jersey.pattern === 'half') {
            ctx.fillRect(105, 0, 60, 512);
            ctx.fillRect(265, 0, 85, 512);
        } else if (jersey.pattern === 'centerBand') {
            ctx.fillRect(85, 0, 45, 512);
            ctx.fillRect(245, 0, 45, 512);
        } else if (jersey.pattern === 'chestBand') {
            ctx.fillRect(0, 160, 512, 130);
        } else if (jersey.pattern === 'sash') {
            ctx.beginPath();
            ctx.moveTo(0, 0); ctx.lineTo(120, 0); ctx.lineTo(512, 512); ctx.lineTo(392, 512);
            ctx.closePath(); ctx.fill();
        } else if (jersey.pattern === 'sleeves') {
            ctx.fillRect(203, 0, 22, 512);
            ctx.fillRect(398, 0, 114, 512);
        }

        const tex = new THREE.CanvasTexture(canvas);
        tex.flipY = false;
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.needsUpdate = true;
        return tex;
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
        gloveMaterials.forEach((m) => {
            m.color.copy(cleanColor);
            m.needsUpdate = true;
        });

        ballMesh.material.map = createBallTexture(ballItem.c1, ballItem.c2);
        ballMesh.material.needsUpdate = true;

        if (!playerModel) return;

        const jerseyTex = createJerseyTexture(jersey);
        const skinColorObj = new THREE.Color(state.skinTone || '#f5cbb0');

        walkModel(playerModel, (child) => {
            if (!child.isMesh || !child.material) return;
            const name = (child.name || '').toLowerCase();

            if (name.includes('shirt') || name.includes('top') || name.includes('jersey') || name.includes('torso')) {
                child.material = new THREE.MeshStandardMaterial({ map: jerseyTex, roughness: 0.7 });
                shirtMeshRef = child;
            } else if (name.includes('short') || name.includes('pant')) {
                child.material = new THREE.MeshStandardMaterial({ color: shortItem.c1, roughness: 0.75 });
            } else if (name.includes('shoe') || name.includes('boot')) {
                child.material = new THREE.MeshStandardMaterial({ color: bootItem.c1, roughness: 0.4 });
            } else if (name.includes('head') || name.includes('skin') || name.includes('face') || name.includes('body') || name.includes('arm') || name.includes('leg')) {
                child.material = new THREE.MeshStandardMaterial({ color: skinColorObj, roughness: 0.65 });
            } else if (Array.isArray(child.material)) {
                child.material = child.material.map((m, idx) => {
                    const mName = (m.name || '').toLowerCase();
                    if (mName.includes('shirt') || mName.includes('top') || idx === 1) {
                        shirtMeshRef = child;
                        return new THREE.MeshStandardMaterial({ map: jerseyTex, roughness: 0.7 });
                    }
                    if (mName.includes('short') || idx === 2) {
                        return new THREE.MeshStandardMaterial({ color: shortItem.c1, roughness: 0.75 });
                    }
                    if (mName.includes('shoe') || mName.includes('boot') || idx === 3) {
                        return new THREE.MeshStandardMaterial({ color: bootItem.c1, roughness: 0.4 });
                    }
                    if (mName.includes('skin') || mName.includes('head') || mName.includes('body') || idx === 0) {
                        return new THREE.MeshStandardMaterial({ color: skinColorObj, roughness: 0.65 });
                    }
                    return m;
                });
            }
        });

        updateShirtBackNumberOverlay();
        rebuildHeadCustomizations();
    }
/* ╔══════════════════════════════════════════════════════════════╗ */
/* ║                     КІНЕЦЬ ЧАСТИНИ 4 з 5                     ║ */
/* ╚══════════════════════════════════════════════════════════════╝ */
/* ╔══════════════════════════════════════════════════════════════╗ */
/* ║                    ПОЧАТОК ЧАСТИНИ 5 з 5                     ║ */
/* ║    shop-3d.js (5/5): Завантаження моделі, анімація і камери  ║ */
/* ╚══════════════════════════════════════════════════════════════╝ */
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('./libs/');
    const loader = new GLTFLoader();
    loader.setDRACOLoader(dracoLoader);

    loader.load('player.glb?v=shop', (gltf) => {
        playerModel = gltf.scene || (gltf.scenes && gltf.scenes.at(0));
        if (!playerModel) return;

        defaultHairMeshes.length = 0;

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
                if (n.includes('head') && !n.includes('top') && !n.includes('end')) {
                    headBone = child;
                }
            }
            if (child.isMesh && child.name) {
                const mName = child.name.toLowerCase();
                if (mName.includes('hair')) {
                    defaultHairMeshes.push(child);
                }
            }
        });

        if (headBone) {
            headBone.add(headCustomHolder);
        }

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
            controls.target.set(0, 1.05, 0);
            camera.position.set(0, 1.25, -2.7);
            controls.update();
        },
        faceFront: () => {
            controls.target.set(0, 1.48, 0);
            camera.position.set(0, 1.55, 1.45);
            controls.update();
        }
    };
}
/* ╔══════════════════════════════════════════════════════════════╗ */
/* ║                     КІНЕЦЬ ЧАСТИНИ 5 з 5                     ║ */
/* ╚══════════════════════════════════════════════════════════════╝ */
