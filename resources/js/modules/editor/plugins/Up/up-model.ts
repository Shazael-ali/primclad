import { Field } from "@/modules/form/lib/field"
import { Model } from "@/modules/form/lib/model"
import { RequiredRule } from "@/modules/form/rules/required"

export class UpModel extends Model {

    get title (): Field {
        return this.field('title', 'Title', this.initData?.title ?? "")
    }

    get desc (): Field {
        return this.field('desc', 'Description', this.initData?.desc ?? "")
    }

    get file (): Field {
        return this.field('file', 'File', this.initData?.file ?? null)
    }

	get rules(): any[] {
        return [
           
        ]
	}
}
