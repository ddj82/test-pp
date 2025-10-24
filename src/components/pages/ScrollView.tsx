import { useRef } from 'react'
import { useScroll, animated, useSpring } from '@react-spring/web'

const PAGE_COUNT = 7

export default function ScrollView() {
    const containerRef = useRef<HTMLDivElement>(null!)

    const [textStyles, textApi] = useSpring(() => ({
        y: '100%',
    }))

    const { scrollYProgress } = useScroll({
        container: containerRef,
        onChange: ({ value: { scrollYProgress } }) => {
            if (scrollYProgress > 0.4) {
                textApi.start({ y: '0' })
            } else {
                textApi.start({ y: '100%' })
            }
        },
        default: {
            immediate: true,
        },
    })

    return (
        <div
            ref={containerRef}
            className="h-screen w-screen overflow-y-scroll bg-black"
        >
            {/* 애니메이션 레이어 */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                {/* 거대한 삼각형 - 계속 위로 올라감 */}
                <animated.div
                    className="absolute left-1/2 bg-gradient-to-br from-purple-600 to-blue-600"
                    style={{
                        width: '300vw',
                        height: '300vh',
                        transform: scrollYProgress.to(val => {
                            const progress = Math.min(val / 0.6, 1)
                            const translateY = 80 - (progress * 280)
                            return `translate(-50%, ${translateY}vh)`
                        }),
                        clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
                    }}
                >
                    <div className="absolute inset-0 flex items-center justify-center"
                         style={{ transform: 'translateY(33.33%)' }}>
                        <h1 className="text-white text-6xl font-bold text-center">
                            <div className="overflow-hidden mb-4">
                                <animated.span className="block" style={textStyles}>
                                    Aha!
                                </animated.span>
                            </div>
                            <div className="overflow-hidden">
                                <animated.span className="block" style={textStyles}>
                                    You found me!
                                </animated.span>
                            </div>
                        </h1>
                    </div>
                </animated.div>
            </div>

            {/* 스크롤 가능한 페이지들 */}
            {new Array(PAGE_COUNT).fill(null).map((_, index) => (
                <div
                    key={index}
                    className="h-screen w-full flex items-center justify-center text-white text-2xl"
                >
                    Page {index + 1}
                </div>
            ))}
        </div>
    )
}