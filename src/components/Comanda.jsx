import styles from "../components/Comanda.module.css";

function Comanda ({ pedidos }) {
    const valorTotal = pedidos.reduce((acc, item) => { 
        return acc + (item.precoUnitario * item.quantidade) }, 0);
      const taxaServico = valorTotal * 0.1
      const valorTotalComTaxa = valorTotal + taxaServico
  return (
   <>
    <div className={styles.recibo}>
        <div className={styles.cabecalho}>
            <h2>🧾 Resumo do pedido:</h2>
            <p>Mesa 08 - Atendende João</p>
        </div>
        <ul className={styles.lista}>
            {pedidos.map((item) => {
                const subtotalItem = item.precoUnitario * item.quantidade;
                return(
                    <li key={item.id} className={styles.itemLista}>
                        <div className={styles.itemLista}>
                            <span>{item.quantidade}</span>
                            <span>{item.nome}</span>
                        </div>
                        <span>R$ {subtotalItem.toFixed(2)}</span>
                    </li>
                )
                }
            )}
        </ul>
        <hr className={styles.linhaDivisoria}/>
        <div className={styles.taxa}>
            <span> Taxa de Serviço (10%)</span>
            <span> R${taxaServico}</span>
             </div>
        <div className={styles.totalDiv}>
            <span> Total a pagar:</span>
            <span className={styles.valorTotal}>R$ {valorTotalComTaxa.toFixed(2)}</span>
        </div>

   </div>
   </>
  );
}

export default Comanda