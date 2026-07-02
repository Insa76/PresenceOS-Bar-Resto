export function calculateAlerts(
  session:any
){

    const alerts=[];

    session.orders.forEach(

        (order:any)=>{

            if(
                order.status==="READY"
            ){

                alerts.push({

                    level:"warning",

                    title:
                    "Pedido listo",

                    message:
                    "Esperando entrega"

                });

            }

        }

    );

    if(
        session.orders.length===0
    ){

        alerts.push({

            level:"info",

            title:
            "Esperando primer pedido",

            message:
            "Cliente explorando la carta"

        });

    }

    return alerts;

}