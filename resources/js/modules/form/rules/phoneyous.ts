import { Rule } from "../lib/rule";

export class PhoneyousRule extends Rule {
  get defaultMessage(): string {
    return "Invalid {attribute}";
  }

  validate(): Promise<boolean> {
    return new Promise((resolve) => {
      const phoneNumber = this.field.value;
      const regex = /^(\+)?[0-9]+$/;

      if (regex.test(phoneNumber)) {
        resolve(true);
      } else {
        resolve(false);
      }
    });
  }
}