
function pagar(dinero) {
    
    let saldo = 1000;

    
    if (dinero > saldo) {
        console.log("Fondos insuficientes.");
        return;
    }

    saldo -= dinero;

   
    console.log(`Has pagado $${dinero}. Tu nuevo saldo es $${saldo}.`);
}
