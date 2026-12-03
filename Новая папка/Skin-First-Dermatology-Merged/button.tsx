import React from 'react';
import { Pressable, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';

type Props = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  style?: ViewStyle;
  textStyle?: TextStyle;
  disabled?: boolean;
};

export default function AppButton({
  title, onPress, variant = 'primary', style, textStyle, disabled = false
}: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled}
      style={[
        styles.base,
        variant === 'primary' && styles.primary,
        variant === 'secondary' && styles.secondary,
        variant === 'outline' && styles.outline,
        disabled && styles.disabled,
        style
      ]}
    >
      <Text style={[
        styles.text,
        variant === 'secondary' && styles.secondaryText,
        variant === 'outline' && styles.outlineText,
        textStyle
      ]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { minHeight: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 18 },
  primary: { backgroundColor: '#245CFF' },
  secondary: { backgroundColor: '#EAF0FF' },
  outline: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#DCE5FF' },
  disabled: { opacity: 0.5 },
  text: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  secondaryText: { color: '#245CFF' },
  outlineText: { color: '#245CFF' }
});
