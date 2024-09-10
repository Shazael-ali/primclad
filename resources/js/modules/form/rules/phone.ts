import { Rule } from "../lib/rule";
import { translate } from "@/lib/metadata";


export class PhoneRule extends Rule {
  get defaultMessage(): string {
    return ` ${translate('Invalid')}` + " {attribute}";
  }

  validate(): Promise<boolean> {
    return new Promise((resolve) => {
      const phoneNumber = this.field.value;

      // If the field is empty, consider it valid
      if (phoneNumber.trim() === "") {
        resolve(true);
        return;
      }

      const regex = /^(\+)?[0-9]+$/;

      if (regex.test(phoneNumber)) {
        resolve(true);
      } else {
        resolve(false);
      }
    });
  }
}