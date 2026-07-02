

import {
  cocktails,
} from "../../data/policastroMenu";

import {
  getCocktailImage,
} from "../../assets/policastro/cocktails";

export default function SignaturePage() {

  return (
  

      <div className="max-w-6xl mx-auto mt-8">

        <div className="mb-10">

          <div
            className="
              text-[#C9A86A]
              uppercase
              tracking-[0.3em]
              text-sm
              mb-3
            "
          >
            Selección Policastro
          </div>

          <h1
            className="
              text-5xl
              font-bold
              text-white
              mb-4
            "
          >
            Cocktails Destacados
          </h1>

          <p
            className="
              text-gray-400
              text-lg
            "
          >
            Nuestra selección recomendada.
          </p>

        </div>

        <div
          className="
            grid
            md:grid-cols-3
            gap-6
          "
        >

          {cocktails.map(
            (cocktail) => (
              <div
                key={cocktail.id}
                className="
                  bg-[#181C22]
                  border
                  border-[#2A2F38]
                  rounded-3xl
                  overflow-hidden
                "
              >

                <img
                  src={
                    getCocktailImage(
                      cocktail.name.toUpperCase()
                    )
                  }
                  alt={cocktail.name}
                  className="
                    w-full
                    h-72
                    object-cover
                  "
                />

                <div className="p-6">

                  <div
                    className="
                      text-[#C9A86A]
                      text-xs
                      uppercase
                      tracking-widest
                      mb-2
                    "
                  >
                    Signature Cocktail
                  </div>

                  <h2
                    className="
                      text-2xl
                      font-bold
                      text-white
                      mb-3
                    "
                  >
                    {cocktail.name}
                  </h2>

                  <p
                    className="
                      text-gray-400
                      mb-4
                    "
                  >
                    {cocktail.description}
                  </p>

                  <div
                    className="
                      text-[#C9A86A]
                      font-bold
                    "
                  >
                    $
                    {cocktail.price.toLocaleString(
                      "es-AR"
                    )}
                  </div>

                </div>

              </div>
            )
          )}

        </div>

      </div>

   
  );
}