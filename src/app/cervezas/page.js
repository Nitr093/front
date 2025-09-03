import Image from "next/image";
import CervezasItem from "@/components/CervezasItem";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export const metadata = {
  title: "Cervezas - Cervecería BENMAN",
  description: "Cervecería BENMAN",
};


export default async function Cervezas() {


  const data = await fetch(`${process.env.NEXT_APP_API_URL}/api/cervezas`)
  const cervezas = await data.json()


  return (
    <main className="container text-light">
      <h1 className="text-center rum-raisin-regular mb-4 my-5 slide-in-2s">Nuestras Cervezas <i className="fa-solid fa-beer-mug-empty fa-bounce"></i></h1>
      <p className="text-center lead mb-5">
        Descubre nuestra selección de cervezas artesanales, cada una elaborada con pasión y
        dedicación para ofrecer sabores únicos que celebran la tradición y la innovación, de nuestra marca
      </p>
      <section>
        <div className="row fade-in">

          {
            cervezas.map(item =>
              <CervezasItem 
                key={item.id}
                imagen={item.imagen}
                nombre={item.nombre}
                ABV={item.ABV}
                IBU={item.IBU}
                descripcion={item.descripcion}
                proceso={item.proceso}
              />)
          }

        </div>
      </section>
    </main>
  );
}