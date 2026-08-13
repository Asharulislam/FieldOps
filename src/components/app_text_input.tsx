import {
  StyleSheet,
  Text,
  TextInput,
  type TextInputProps,
  View,
} from 'react-native';

type AppTextInputProps = TextInputProps & {
  label?: string;
  error?: string;
};

export default function AppTextInput({
  label,
  error,
  style,
  ...textInputProps
}: AppTextInputProps) {
  return (
    <View style={styles.container}>
      {label ? <Text style={styles.label}>{label}</Text> : null}

      <TextInput
        {...textInputProps}
        style={[styles.input, error ? styles.inputError : null, style]}
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 6,
  },
  label: {
    color: '#111827',
    fontSize: 14,
    fontWeight: '600',
  },
  input: {
    borderColor: '#d1d5db',
    borderRadius: 12,
    borderWidth: 1,
    backgroundColor: '#ffffff',
    fontSize: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  inputError: {
    borderColor: '#dc2626',
  },
  error: {
    color: '#dc2626',
    fontSize: 13,
  },
});
