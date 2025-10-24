import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment, Text } from '@react-three/drei'
import { useSpring, animated } from '@react-spring/three'
import { useState, useRef } from 'react'
import * as THREE from 'three'

// 애니메이션 설정
const AnimatedCamera = ({ stage }: { stage: number }) => {
    // 카메라 위치를 stage에 따라 변경
    const cameraPositions = [
        [0, 5, 20],  // Stage 0: 숲 전체
        [0, 2, 8],   // Stage 1: 나무 하나
        [2, 3, 5],   // Stage 2: 가지
        [0.5, 2, 2], // Stage 3: 나뭇잎
    ]

    const spring = useSpring({
        position: cameraPositions[stage],
        config: { mass: 1, tension: 80, friction: 40 }
    })

    return <animated.perspectiveCamera position={spring.position as any} />
}

// 흔들리는 나무 컴포넌트
const SwayingTree = ({ position, onClick }: any) => {
    const meshRef = useRef<THREE.Mesh>(null!)

    // 바람 효과
    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime) * 0.05
        }
    })

    return (
        <mesh ref={meshRef} position={position} onClick={onClick}>
            {/* 나무 기둥 */}
            <cylinderGeometry args={[0.3, 0.4, 4, 8]} />
            <meshStandardMaterial color="#8B4513" />
        </mesh>
    )
}

export default function ForestPortfolio() {
    const [stage, setStage] = useState(0)

    return (
        <div className="h-screen w-screen">
            <Canvas>
                <AnimatedCamera stage={stage} />

                {/* 조명 */}
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 5]} intensity={1} />

                {/* 숲 배경 */}
                <Environment preset="forest" background />

                {/* 클릭 가능한 나무 */}
                <SwayingTree
                    position={[0, 0, 0]}
                    onClick={() => setStage(stage + 1)}
                />

                {/* Stage별 텍스트 */}
                {stage === 1 && (
                    <Text position={[0, 3, 0]} fontSize={0.5}>
                        안녕하세요! 👋
                    </Text>
                )}

                <OrbitControls enableZoom={false} />
            </Canvas>

            {/* UI 오버레이 */}
            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white">
                현재 Stage: {stage}
            </div>
        </div>
    )
}