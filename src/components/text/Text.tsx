import { Text as DefaultText } from "react-native";

interface ITextProps {
  text: string;
  style?: any;
}

export const Text = ({ text, style }: ITextProps) => {
  return <DefaultText style={style}>{text}</DefaultText>;
};
