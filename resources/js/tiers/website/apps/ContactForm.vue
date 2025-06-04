<script setup lang="ts">
import Button from "@/modules/bootstrap/components/Button.vue";
import StringInput from "@/modules/form/components/StringInput.vue";
import TextInput from "@/modules/form/components/TextInput.vue";
import { createModel } from "@/modules/form/hooks/model";
import { Field } from "@/modules/form/lib/field";
import { Model } from "@/modules/form/lib/model";
import { RequiredRule } from "@/modules/form/rules/required";
import { StringRule } from "@/modules/form/rules/string";
import { mdiAccount, mdiFormTextboxPassword, mdiSend } from "@mdi/js";
import { onMounted, onUnmounted, ref } from "vue";
import Icon from "@/components/Icon.vue";
import { api } from "@/lib/api";
import { metadata, translate } from "@/lib/metadata";
import { isDark } from "@/modules/theme";
// import { createApp } from "vue";
import RecaptchaInput from "@/modules/form/components/RecaptchaInput.vue";
import { successToast } from "@/modules/bootstrap/lib/toast";

import App from "vue";
type Props = {
    redirectUrl?: string;
};
const { redirectUrl = "" } = defineProps<Props>();

class ContactForm extends Model {
    get name (): Field {
        return this.field("name", translate("Name"), this.initData?.name ?? "");
    }
    get email (): Field {
        return this.field("email", translate("Email"), this.initData?.email ?? "");
    }
    get phone (): Field {
        return this.field("phone", translate("Phone"), this.initData?.phone ?? "");
    }
    get message (): Field {
        return this.field(
            "message",
            translate("Message"),
            this.initData?.message ?? ""
        );
    }



    get rules (): any[] {
        return [
            [[this.name, this.phone, this.email, this.message], StringRule],
            [[this.name, this.phone, this.email, this.message], RequiredRule],
        ];
    }
}
// const button = ref<any>(null);

const [model, newModel, destroyModel] = createModel(ContactForm);

const send = () => {
    console.log(model.value?.data);

    model.value?.validate()?.then((valid: boolean) => {
        if (valid) {
            //   button.value?.start?.();
            api()
                .post("/test", model.value?.data ?? {})
                .then(({ data }: any) => {
                    successToast("email sent successfuly");
                })
                .catch((err) => {
                    model.value?.addRemoteErrors?.(err);
                })
                .finally(() => {
                    //   button.value?.stop?.();
                });
        }
    });
};

onMounted(() => {
    newModel();
});

onUnmounted(() => {
    destroyModel();
});
</script>
<template>
    <form
        v-if="model"
        @submit.prevent="send"
        class="contact-form-vue"
    >
        <StringInput
            :field="model.name"
            :class="'name'"
            no-label
        > </StringInput>

        <StringInput
            :field="model.phone"
            :class="'number'"
            no-label
        > </StringInput>

        <StringInput
            :field="model.email"
            :class="'mail'"
            no-label
        > </StringInput>

        <TextInput
            :placeholder="'Your Message'"
            :field="model.message"
            :class="'message'"
            no-label
        ></TextInput>


        <div class="d-flex justify-content-center align-items-center button">
            <Button
                type="submit"
                color="primary"
                class="submit"
                spinner-color="light"
                ref="button"
            >
                {{ translate("Submit") }}
            </Button>
        </div>
    </form>
</template>
<style lang="scss">
#ContactForm {
    .contact-form-vue {
        width: 100%;
        // height: 400px;
        display: flex;
        justify-content: space-between;
        flex-wrap: wrap;

        .field-wrapper-name,
        .field-wrapper-phone {
            width: 100%;

            .input-group {
                input {
                    font-size: 13px;
                    background-color: white;
                    margin-top: 3%;
                }
            }
        }

        .field-wrapper-message,
        .field-wrapper-email {
            width: 100%;

            .input-group {
                height: 100%;

                input {
                    font-size: 13px;
                    background-color: #fff;
                    margin-top: 3%;
                }
            }
        }

        .field-wrapper-email {
            height: 20%;
        }

        .field-wrapper-message {
            height: 40%;
        }

        .recaptcha {
            margin: 4% 0%;
        }

        .input-group {
            input {
                border-style: none;
                //   border-bottom-style: solid;
                //   border-bottom-color: #d3d8de;
                background: transparent;
                margin-top: 0;
                border-radius: 0;

                ::placeholder {
                    font-style: poppins;
                    //color:#9CA0A5;
                    color: red;
                }

                padding: 4%;
            }

            .mail {
                width: 100%;
                height: 20%;
            }

            .message {
                width: 100%;
                height: 20vh;
                border-radius: 0;
                margin: 5% 0%;
                border: none;
            }
        }
    }
}

// .number{
//     float: right;
//     width:47%;
//     height:70px;

// }
// .name{
//     float:left;
//     width:47%;
//     height:70px;

// }
// .mail{
//     width:100%;
//     height:20%;
// }
// .message{
//     width:100%;
//     height:40%;

// }
.button {
    width: 100%;
    margin-top: 3%;
    margin-bottom: 3%;
}

.submit {
    display: block;
    margin: auto;
    border: 1px solid #1077ac;
    color: #1077ac;
    background-color: transparent;
    width: 100%;
    border-radius: 0;
}

textarea {
    &::placeholder {
        font-size: 13px;
    }
}
</style>
