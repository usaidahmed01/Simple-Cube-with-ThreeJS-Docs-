import React from 'react'
import { useRef, useEffect } from 'react';
import * as THREE from "three";

const Cube = () => {
    const mountRef = useRef(null);

    useEffect(() => {
        const scene = new THREE.Scene();

        const camera = new THREE.PerspectiveCamera(
            35,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        camera.position.z = 5;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        mountRef.current.appendChild(renderer.domElement);

        const geometry = new THREE.BoxGeometry(1, 1, 1);
        // const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
        const materials = [
            new THREE.MeshBasicMaterial({ color: "#1c92d2" }), // red
            new THREE.MeshBasicMaterial({ color: "#a8eb12" }), // blue
            new THREE.MeshBasicMaterial({ color: "#5cdb95" }), // green
            new THREE.MeshBasicMaterial({ color: "#5C7852" }), // yellow
            new THREE.MeshBasicMaterial({ color: "#152331" }), // orange
            new THREE.MeshBasicMaterial({ color: "#056b3b" })  // purple
        ];
        // const material2 = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
        const cube = new THREE.Mesh(geometry, materials);

        scene.add(cube);

        const animate = () => {
            requestAnimationFrame(animate);
            cube.rotation.x += 0.01;
            cube.rotation.y += 0.01;
            renderer.render(scene, camera);
        };

        animate();

        return () => {
            renderer.dispose();
        };
    }, []);

    return <div ref={mountRef}></div>;
}

export default Cube