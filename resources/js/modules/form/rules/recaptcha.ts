import { Rule } from "../lib/rule";
import { translate } from "@/lib/metadata";

declare var window: any;

export class RecaptchaRule extends Rule {
  public widget: any = null;

  get defaultMessage(): string {
    return `{attribute}  ${translate('not verified')}`;
  }
  validate(): Promise<boolean> {
    return new Promise((resolve) => {
      const response = window.grecaptcha.getResponse(this.widget);
      resolve(response);
    });
  }
}
