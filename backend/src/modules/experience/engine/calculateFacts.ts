export function calculateFacts(
    context:any
){

    return{

        hasOrders:
            context.orders.length > 0,

        hasReadyOrder:
            context.orders.some(
                (o:any)=>
                    o.status==="READY"
            ),

        hasPreparingOrder:
            context.orders.some(
                (o:any)=>
                    o.status==="PREPARING"
            ),

        hasRequestedBill:
            context.stage==="REQUEST_BILL",

        orderCount:
            context.orders.length,

        guestCount:
            context.guests.length,

        total:
            context.total,

        minutesSinceLastOrder:
            context.minutesSinceLastOrder,

    };

}