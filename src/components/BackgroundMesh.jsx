import './backgroundMesh.css';

const meshLayers = ['steel', 'olive', 'beige', 'cyan', 'yellow', 'white'];

export default function BackgroundMesh() {
  return (
    <div className="site-mesh" aria-hidden="true">
      <div className="site-mesh-field">
        {meshLayers.map((color) => (
          <span key={color} className={`site-mesh-layer site-mesh-${color}`} />
        ))}
      </div>
    </div>
  );
}
