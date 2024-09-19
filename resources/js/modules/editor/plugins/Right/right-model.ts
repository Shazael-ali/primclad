import { Field } from "@/modules/form/lib/field"
import { Model } from "@/modules/form/lib/model"
import { RequiredRule } from "@/modules/form/rules/required"

export class RightModel extends Model {

    get title (): Field {
        return this.field('title', 'Title', this.initData?.title ?? "")
    }

    get desc (): Field {
        return this.field('desc', 'Description', this.initData?.desc ?? "")
    }

    get image (): Field {
        return this.field('image', 'Image', this.initData?.image ?? null)
    }

	get rules(): any[] {
        return [
           // [[this.title, this.desc , this.image], RequiredRule]
        ]
	}
}
