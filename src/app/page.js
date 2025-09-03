import styles from "./page.module.css";
import "bootstrap/dist/css/bootstrap.min.css"; // Importar CSS de Bootstrap
import Link from "next/link";
import Image from "next/image";




export default function Home() {
  return (
    <main className="container text-light my-5 fade-in">
      <h1 className="text-center rum-raisin-regular">Bienvenidos a Nuestra Cervecería Artesanal</h1>
      <p className="text-center lead">
        Descubre la pasión por las cervezas artesanales, elaboradas con ingredientes de calidad y un toque único.
        ¡Explora nuestro mundo de sabores y mantente al tanto de nuestras novedades!
      </p>
      <section>
        <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel">
          <div className="carousel-inner">
            <div className="carousel-item active">
              <Image src="/images/cerveceriaBenman.jpg"
                width={1200}
                height={900}
                className="d-block w-100 img-fluid"
                alt="cerveceria" />
            </div>
            <div className="carousel-item">
              <Image src="/images/cerveceriaBenman2.jpg"
                width={1200}
                height={900}
                className="d-block w-100 img-fluid"
                alt="cerveceria2" />
            </div>
            <div className="carousel-item">
              <Image src="/images/cerveceriaBenman1.jpg"
                width={1200}
                height={900}
                className="d-block w-100 img-fluid"
                alt="cerveceria3" />
            </div>
          </div>
          <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </section>


      {/* seccion de cervezas en pagina INDEX */}
      <section className="my-5 container">

        <h2 className='rum-raisin-regular my-4 fs-1 text'>Algunas de nuestras Cervezas <i className="fa-solid fa-beer-mug-empty fa-bounce"></i></h2>

        <div className="accordion accordion-flush" id="accordionFlushExample">  

            <h2 className="accordion-header">
              <button className="accordion-button collapsed rounded-pill" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseOne" aria-expanded="false" aria-controls="flush-collapseOne">
                IPA CITRUS
              </button>
            </h2>
            <div id="flush-collapseOne" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
              <div className="accordion-body">
                <Image
                  src='/images/ipa_citrus.jpg'
                  alt="ipa_citrus"
                  width={300}
                  height={390}
                  className="img-fluid"
                />
                <hr></hr>
                <h5 className="card-title">IPA Citrus</h5>
                <p className="card-text">Una IPA refrescante con notas cítricas y un amargor equilibrado.</p>
              </div>
            </div>
          
<hr></hr>
          
            <h2 className="accordion-header">
              <button className="accordion-button collapsed rounded-pill" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseTwo" aria-expanded="false" aria-controls="flush-collapseTwo">
                STOUT CHOCOLATE
              </button>
            </h2>
            <div id="flush-collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
              <div className="accordion-body">
                <Image
                  src='/images/stout_chocolate.jpg'
                  alt="stout_chocolate"
                  width={300}
                  height={390}
                  className="img-fluid"
                />
                <hr></hr>
                <h5 className="card-title">Stout Chocolate</h5>
                <p className="card-text">Una IPA refrescante con notas cítricas y un amargor equilibrado.</p>
              </div>
            </div>
          


<hr></hr>


          <h2 className="accordion-header">
              <button className="accordion-button collapsed rounded-pill" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseThree" aria-expanded="false" aria-controls="flush-collapseThree">
                BLONDE ALE
              </button>
            </h2>

            <div id="flush-collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
              <div className="accordion-body">
                <Image
                  src='/images/blonde_ale.jpg'
                  alt="blonde_ale"
                  width={300}
                  height={390}
                  className="img-fluid"
                />
                <hr></hr>
                <h5 className="card-title">Stout Chocolate</h5>
                <p className="card-text">Una IPA refrescante con notas cítricas y un amargor equilibrado.</p>
              </div>
            </div>


        </div>

        
        <div className="botonCerveza">
          <Link href="/cervezas">
                <button type="button" className="btn btn-dark btn-lg mt-4 fa-fade">¡PARA VER TODAS NUESTRAS CERVEZAS HACÉ CLICK ACA! <i className="fa-solid fa-arrow-pointer fa-beat"></i></button>
              </Link>
          
        </div>
      </section>
      <hr></hr>
      <section className="text-center my-3 text-warning">
        <h2 className="mb-3 rum-raisin-regular">Próximos Eventos</h2>
        <p>No te pierdas nuestras catas y lanzamientos. <br></br>¡Pronto más detalles!</p>
        {/* <a href="/novedades" className="btn btn-primary">Ver Novedades</a> */}
      </section>
    </main>





  );
}
