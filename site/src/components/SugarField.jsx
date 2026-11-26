import { useEffect, useRef } from 'react'

/* One whisper-level environment: sugar dust drifting in depth behind the glass of the page */
export default function SugarField() {
  const host = useRef(null)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce), (max-width: 720px)').matches) return
    let dispose = () => {}
    let dead = false
    import('three').then((THREE) => {
      if (dead) return
      let renderer
      try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' }) } catch { return }
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5))
      host.current.appendChild(renderer.domElement)
      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 40)
      camera.position.z = 10

      const dot = document.createElement('canvas')
      dot.width = dot.height = 64
      const g = dot.getContext('2d')
      const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32)
      grad.addColorStop(0, 'rgba(255,240,220,1)')
      grad.addColorStop(1, 'rgba(255,240,220,0)')
      g.fillStyle = grad
      g.fillRect(0, 0, 64, 64)

      const COUNT = 380
      const pos = new Float32Array(COUNT * 3)
      for (let i = 0; i < COUNT; i++) pos.set([(Math.random() - 0.5) * 26, (Math.random() - 0.5) * 18, (Math.random() - 0.5) * 8], i * 3)
      const geometry = new THREE.BufferGeometry()
      geometry.setAttribute('position', new THREE.BufferAttribute(pos, 3))
      const material = new THREE.PointsMaterial({ size: 0.09, map: new THREE.CanvasTexture(dot), transparent: true, opacity: 0.45, depthWrite: false })
      const points = new THREE.Points(geometry, material)
      scene.add(points)

      const resize = () => {
        renderer.setSize(innerWidth, innerHeight)
        camera.aspect = innerWidth / innerHeight
        camera.updateProjectionMatrix()
      }
      resize()
      addEventListener('resize', resize)
      let last = 0
      renderer.setAnimationLoop((t) => {
        const dt = Math.min(0.05, (t - last) / 1000)
        last = t
        for (let i = 1; i < pos.length; i += 3) {
          pos[i] -= dt * 0.18
          if (pos[i] < -9) pos[i] = 9
        }
        geometry.attributes.position.needsUpdate = true
        points.rotation.y = Math.sin(t / 22000) * 0.12
        camera.position.y = -((scrollY * 0.0006) % 1.5)
        renderer.render(scene, camera)
      })
      dispose = () => {
        renderer.setAnimationLoop(null)
        removeEventListener('resize', resize)
        geometry.dispose()
        material.map.dispose()
        material.dispose()
        renderer.dispose()
        renderer.domElement.remove()
      }
    })
    return () => { dead = true; dispose() }
  }, [])

  return <div ref={host} className="pointer-events-none fixed inset-0 z-30" aria-hidden="true" />
}
