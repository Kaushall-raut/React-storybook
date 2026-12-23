import { Button } from "./Button";

export default {
  title: "UI kit/Button",
  component: Button,

  parameters:{
    layout:"centered",
  },        
  args:{
    variant:"primary"
  },
  tags:['autodocs']
};

export const Primary = {
    name:"Submit",
  args: {
    label: "Primary Button",
    variant: "primary",
    size: "medium",
    disable: true,
  },
};

export const Secondary = {
    args:{
        label:"Secondary Button",
        variant:"secondary",
        size:"medium",
        disable: false

    }
}

export const Danger={
    args:{
        label:"Danger",
        variant:"danger",
        size:"large"
    }
}