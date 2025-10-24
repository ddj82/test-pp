import { Canvas, extend } from '@react-three/fiber'
import type { Object3DNode } from '@react-three/fiber'
import { LumaSplatsThree } from '@lumaai/luma-web'
import { OrbitControls, Text } from '@react-three/drei'
import { CineonToneMapping, MathUtils } from 'three'

// Make LumaSplatsThree available to R3F
extend({ LumaSplats: LumaSplatsThree })

// For TypeScript support:
declare module '@react-three/fiber' {
    interface ThreeElements {
        lumaSplats: Object3DNode<LumaSplatsThree, typeof LumaSplatsThree>
    }
}

export default function LumaTest() {
    return (
        <div className="h-screen w-screen">
            <Canvas
                gl={{
                    antialias: false,
                    toneMapping: CineonToneMapping,
                }}>
                <OrbitControls />
                <Text position={[0, 0, -3]} rotation={[0, MathUtils.degToRad(20), 0]}>
                    Hello World
                </Text>

                <group position={[0, 0, 0]} rotation={[0, MathUtils.degToRad(0), 0]} scale={1}>
                    <lumaSplats
                        source="https://lumalabs.ai/capture/da82625c-9c8d-4d05-a9f7-3367ecab438c"
                    />
                </group>
            </Canvas>
        </div>
    )
}
