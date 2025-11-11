import { useState } from 'react';
import { View, TextInput, Text, StyleSheet, ViewStyle, Platform } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { Spacing } from '../theme/spacing';

const IPHONE_FONT_SCALE = Platform.OS === 'ios' && !__DEV__ ? 0.95 : 1;

interface InputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  editable?: boolean;
  style?: ViewStyle;
}

export default function Input({
  label,
  value,
  onChangeText,
  placeholder,
  editable = true,
  style,
}: InputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const { colors } = useTheme();

  return (
    <View style={[styles.container, style]}>
      <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
      <TextInput
        style={[
          styles.input,
          {
            borderColor: isFocused ? colors.accent : colors.border,
            backgroundColor: isFocused ? colors.accentLight : colors.background,
            color: colors.text,
            borderWidth: isFocused ? 2 : 1,
          },
          !editable && { backgroundColor: colors.surface, color: colors.textSecondary, opacity: 0.6 },
        ]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        editable={editable}
        placeholderTextColor={colors.textSecondary}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: Spacing.sm,
  },
  label: {
    fontSize: Math.round(14 * IPHONE_FONT_SCALE),
    fontWeight: '600',
    marginBottom: Spacing.sm,
    lineHeight: Math.round(20 * IPHONE_FONT_SCALE),
  },
  input: {
    borderRadius: 8,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.md,
    fontSize: Math.round(16 * IPHONE_FONT_SCALE),
    lineHeight: Math.round(24 * IPHONE_FONT_SCALE),
    minHeight: 48,
  },
});
