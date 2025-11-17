import { useState } from "react";
import "./Lottery.css";
import { genTicket, sum } from "./helper";
import Ticket from "./Ticket";

export default function Lottery({ n = 3, winCondition }) {
  const [ticket, setTicket] = useState(genTicket(n));
  const isWinning = winCondition(ticket);

  const buyTicket = () => {
    setTicket(genTicket(n));
  };

  return (
    <div className="LotteryCard">
      <h1>Lottery Game!</h1>

      <Ticket ticket={ticket} />

      <button onClick={buyTicket}>Buy New Ticket</button>

      {isWinning && (
        <h3 className="winMessage"> Congratulations, you won!</h3>
      )}
    </div>
  );
}
