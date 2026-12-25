export class InvalidAmountError extends Error {
  constructor(message = "Enter a positive, finite amount") {
    super(message);
    this.name = "InvalidAmountError";
  }
}

export class InsufficientFundsError extends Error {
  constructor(needed: number, available: number) {
    super(`needed ${needed.toLocaleString("en-US")}, available ${available.toLocaleString("en-US")}`);
    this.name = "InsufficientFundsError";
  }
}
