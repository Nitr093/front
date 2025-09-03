import Image from "next/image"
import "@/styles/estiloCerveceria.css";

export default async function CervezasItem(props) {

    const { nombre, ABV, IBU, descripcion, proceso, imagen } = props

    return (
        <div className="container col-md-4 mb-4">
            <div className="card h-100">
                <Image
                    src={imagen}
                    alt={nombre}
                    width={300}
                    height={390}
                    className="card-img-top img-fluid"
                    
                />
                <div className="card-body">
                    <h5 className="card-title rum-raisin-regular fs-2 text">{nombre}</h5>
                    <p className="card-text"><strong>ABV:</strong> {ABV} | <strong>IBU:</strong> {IBU}</p>
                    <h6 className="rum-raisin-regular fs-5 text">Descripción</h6>
                    <p className="card-text">{descripcion}</p>
                    <h6 className="rum-raisin-regular fs-5 text">Proceso de Elaboración</h6>
                    <div dangerouslySetInnerHTML={{ __html: proceso }}></div>
                </div>
            </div>
        </div>
    )
}