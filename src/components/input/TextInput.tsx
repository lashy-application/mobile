import { TextInput } from "react-native";

interface IInputProps {
  text: string;
}

export const Input = ({ text }: IInputProps) => {
  return <TextInput>{text}</TextInput>;
};
