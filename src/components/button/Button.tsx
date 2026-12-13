import { Pressable } from "react-native";
//
import { Text } from "../text/Text";
interface IButtonProps {
  text: string;
  onPress: () => void;
}

export const Button = ({ text, onPress }: IButtonProps) => {
  return (
    <Pressable onPress={onPress}>
      <Text text={text} />
    </Pressable>
  );
};
