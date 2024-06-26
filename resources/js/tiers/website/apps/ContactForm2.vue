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
import { nextTick, onMounted, onUnmounted, ref } from "vue";
import Icon from "@/components/Icon.vue";
import { api } from "@/lib/api";
import { metadata, translate } from "@/lib/metadata";
import { isDark } from "@/modules/theme";
 import { createApp } from "vue";
import RecaptchaInput from "@/modules/form/components/RecaptchaInput.vue";
import { successToast } from "@/modules/bootstrap/lib/toast";

import App from "vue";
type Props = {
  redirectUrl?: string;
};

const { redirectUrl = "" } = defineProps<Props>();

class ContactForm extends Model {
  get name(): Field {
    return this.field("name", translate("Name"), this.initData?.name ?? "");
  }
  get email(): Field {
    return this.field("email", translate("Email"), this.initData?.email ?? "");
  }
  get phone(): Field {
    return this.field("phone", translate("Phone"), this.initData?.phone ?? "");
  }
  get message(): Field {
    return this.field(
      "message",
      translate("How can we help you ? "),
      this.initData?.message ?? ""
    );
  }
  get rules(): any[] {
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
          destroyModel();
          nextTick(() => {
          newModel();
        });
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

  <form v-if="model" @submit.prevent="send" class="contact-form-vue">
    <div class="row g-0 w-100 form-row1">
      <div class="col-12 col-lg-6 g-0  nam-col">
         <StringInput :field="model.name" :class="'name'" id="name-in" :placeholder="''"> 
         </StringInput>
      </div>
    <div class="col-12 col-lg-6 g-0  nam-col">
         <StringInput :field="model.phone" :class="'number'" id="phone-in"  :placeholder="''"> 
         </StringInput>
    </div>
    </div>
    <StringInput :field="model.email" :class="'mail'"  id="email-in"  :placeholder="''"> 
    </StringInput>

    <TextInput
      :placeholder="''"
      :field="model.message"
      :class="'message'"
      id="msg-in"
      >
    </TextInput>
    <div class="d-flex justify-content-center align-items-center button">
      <Button
        type="submit"
        id="btn-in"
        color="primary"
        class="submit"
        spinner-color="light"
        ref="button">
        {{ translate("Submit") }}
      </Button>
    </div>

  </form>

</template>
<style lang="scss">
.namp-col{
  margin-bottom: 2vw;
  @media (max-width:767px){
    margin-bottom: 0px !important;
  }
}
.form-row1{
  @media (max-width:767px){
    height: 167px ;
  }
  height: 5.5vw;
}
.field-wrapper-name{
  @media (max-width:767px){
    height: fit-content;
  }
}
#name-in{
  border-radius: 11px   !important;
  margin: 3px !important;
  box-shadow:  1px 1px 1px #bcbbbb !important;
  @media (max-width:767px){
  }
}
#phone-in{
  border-radius: 11px  !important;
  margin: 3px !important;
  box-shadow:  1px 1px 1px #bcbbbb !important;
  margin-bottom: 0px !important;
  
}
#email-in{
  border-radius: 11px  !important;
  margin: 3px !important;
  box-shadow:  1px 1px 1px #bcbbbb !important;
  margin-bottom: 15px !important;
}
#msg-in{
  @media (max-width:767px){

  }
  border-radius:  16px  !important;
  margin: 3px !important;
  box-shadow:  1px 1px 1px #bcbbbb !important;
  
}
#btn-in{
  @media (max-width:767px){
    width: 71px !important;
  }
  background-color: white !important;
  color:#12658f !important ;
  width: 15vw !important;
  border: 0px !important;
  box-shadow:  1px 1px 1px #bcbbbb !important;
}
#ContactForm2 {
  @media (max-width:767px){
    width: 78vw;
  }
  width: 37vw;
  .contact-form-vue {
    width: 100%;
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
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
      // height: 20%;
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
        background: transparent;
        margin-top: 0;
        border-radius: 0;
        ::placeholder {
          font-style: poppins;      
          color: red;
        }
        width: 50% !important   ;
      }
      .mail {
        width: 100%;
        height: 20%;
      }
      .message {
        @media (max-width:767px){
          height: 14vh;
        }
        margin-top: 5%;
        width: 100%;
        height: 20vh;
        border-radius: 0;
      }
    }
  }
  textarea {
    &::placeholder {
      position: absolute;
      top: 0;
      font-size: 13px;
    }
  }

  placeholder {
    font-size: 1px; 
  }

  .button {
    width: 100%;
    margin-top: 3%;
    margin-bottom: 3%;
  }
  .submit {
    display: block;
    margin: auto;
    border: 1px solid white;
    color: white;
    background-color: transparent;
    width: 100%;
    border-radius: 0;
  }
}
</style>
