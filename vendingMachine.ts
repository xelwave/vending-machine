type State = "idle" | "collecting" | "dispensing";
type VendingEvent = "INSERT_COIN" | "SELECT" | "CANCEL" | "DISPENSE_DONE";

class VendingMachine {
  private state: State = "idle";
  private coins = 0;
  private lastChange = 0;
  private static readonly PRICE = 3;

  get value(): State {
    return this.state;
  }
  get balance(): number {
    return this.coins;
  }
  get change(): number {
    return this.lastChange;
  }

  send(event: VendingEvent): State {
    switch (this.state) {
      case "idle":
        if (event === "INSERT_COIN") {
          this.coins = 1;
          this.state = "collecting";
        }
        break;

      case "collecting":
        if (event === "INSERT_COIN") {
          this.coins++;
        } else if (event === "CANCEL") {
          this.coins = 0;
          this.state = "idle";
        } else if (event === "SELECT") {
          if (this.coins >= VendingMachine.PRICE) {
            this.state = "dispensing";
          }
        }
        break;

      case "dispensing":
        if (event === "DISPENSE_DONE") {
          this.lastChange = this.coins - VendingMachine.PRICE;
          this.coins = 0;
          this.state = "idle";
        }
        break;
    }

    return this.state;
  }
}