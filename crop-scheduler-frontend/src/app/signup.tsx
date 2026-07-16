import axios from 'axios';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AuthLogo } from '@/components/AuthLogo';
import { useAuth } from '@/components/auth/AuthProvider';
import { colors } from '@/constants/colors';
import { apiBaseUrl } from '@/utils/api';

const loginRoute = '/login' as never;
const homeRoute = '/home' as never;

function SectionTitle({ children }: { children: string }) {
  return <Text style={styles.sectionTitle}>{children}</Text>;
}

function Field({
  label,
  placeholder,
  optional,
  keyboardType,
  autoCapitalize,
  value,
  onChangeText,
}: {
  label: string;
  placeholder: string;
  optional?: boolean;
  keyboardType?: 'default' | 'email-address' | 'phone-pad';
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  value: string;
  onChangeText: (value: string) => void;
}) {
  return (
    <View style={styles.field}>
      <View style={styles.labelRow}>
        <Text style={[styles.label, styles.inlineLabel]}>{label}</Text>
        {optional ? <Text style={styles.optional}>optional</Text> : null}
      </View>
      <TextInput
        autoCapitalize={autoCapitalize}
        keyboardType={keyboardType}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#878B83"
        style={styles.input}
        value={value}
      />
    </View>
  );
}

function PasswordField({
  label,
  placeholder,
  value,
  onChangeText,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (value: string) => void;
}) {
  const [visible, setVisible] = useState(false);

  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputWithAction}>
        <TextInput
          autoCapitalize="none"
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#878B83"
          secureTextEntry={!visible}
          style={styles.flexInput}
          value={value}
        />
        <Pressable onPress={() => setVisible((value) => !value)} hitSlop={10}>
          <Text style={styles.showText}>{visible ? 'Hide' : 'Show'}</Text>
        </Pressable>
      </View>
    </View>
  );
}

export default function SignupScreen() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [area, setArea] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { signup } = useAuth();

  async function handleSignup() {
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName || !trimmedPhone || !password) {
      setErrorMessage('Enter your full name, phone number, and password.');
      return;
    }

    if (password.length < 6) {
      setErrorMessage('Password must be at least 6 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match.');
      return;
    }

    setErrorMessage('');
    setIsSubmitting(true);

    try {
      await signup({
        name: trimmedName,
        phone: trimmedPhone,
        password,
        area: area.trim(),
      });
      router.replace(homeRoute);
    } catch (error) {
      setErrorMessage(getAuthErrorMessage(error, 'Unable to create account. Please try again.'));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboard}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled">
          <View style={styles.header}>
            <AuthLogo size={86} />
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>Get our farming advice</Text>
          </View>

          <View style={styles.card}>
            <SectionTitle>Personal Info</SectionTitle>
            <Field
              label="Full Name"
              onChangeText={setName}
              placeholder="Ravi Kumar"
              autoCapitalize="words"
              value={name}
            />
            <Field
              label="Phone Number"
              onChangeText={setPhone}
              placeholder="+91 98765 43210"
              keyboardType="phone-pad"
              value={phone}
            />
            <Field
              label="Email"
              onChangeText={setEmail}
              placeholder="ravi@example.com"
              optional
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
            />

            <View style={styles.divider} />

            <SectionTitle>Account</SectionTitle>
            <Field
              label="Username"
              onChangeText={setUsername}
              placeholder="e.g. rajesh_nanded"
              autoCapitalize="none"
              value={username}
            />
            <PasswordField
              label="Password"
              onChangeText={setPassword}
              placeholder="Min. 6 characters"
              value={password}
            />
            <PasswordField
              label="Confirm Password"
              onChangeText={setConfirmPassword}
              placeholder="Re-enter password"
              value={confirmPassword}
            />

            <View style={styles.divider} />

            <SectionTitle>Details</SectionTitle>
            <Field
              label="Region"
              onChangeText={setArea}
              placeholder="e.g. Nanded, Guntur"
              autoCapitalize="words"
              value={area}
            />
          </View>

          {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}

          <Pressable
            disabled={isSubmitting}
            style={[styles.primaryButton, isSubmitting && styles.disabledButton]}
            onPress={handleSignup}>
            {isSubmitting ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.primaryText}>Create Account</Text>
            )}
          </Pressable>

          <Pressable style={styles.altRow} onPress={() => router.push(loginRoute)}>
            <Text style={styles.altText}>Already have an account? </Text>
            <Text style={styles.altLink}>Sign In</Text>
          </Pressable>

          <Pressable style={styles.guestButton} onPress={() => router.replace(homeRoute)}>
            <Text style={styles.guestText}>Continue without login</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function getAuthErrorMessage(error: unknown, fallback: string) {
  if (!axios.isAxiosError(error)) {
    return fallback;
  }

  const data = error.response?.data;

  if (typeof data === 'string') {
    return data;
  }

  if (data && typeof data === 'object') {
    for (const value of Object.values(data as Record<string, unknown>)) {
      if (typeof value === 'string') {
        return value;
      }

      if (Array.isArray(value) && typeof value[0] === 'string') {
        return value[0];
      }
    }
  }

  if (error.code === 'ECONNABORTED') {
    return `Backend is taking too long to respond at ${apiBaseUrl}.`;
  }

  if (error.request && !error.response) {
    return `Cannot reach backend at ${apiBaseUrl}. Check backend server and network.`;
  }

  return fallback;
}

const shadow = {
  shadowColor: colors.shadow,
  shadowOffset: { width: 0, height: 8 },
  shadowOpacity: 0.09,
  shadowRadius: 15,
  elevation: 4,
};

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: colors.background,
    flex: 1,
  },
  keyboard: {
    flex: 1,
  },
  content: {
    paddingBottom: 28,
    paddingHorizontal: 22,
    paddingTop: 8,
  },
  header: {
    alignItems: 'center',
    paddingBottom: 28,
  },
  title: {
    color: colors.primary,
    fontSize: 25,
    fontWeight: '900',
    letterSpacing: 0,
    lineHeight: 32,
    marginTop: 20,
    textAlign: 'center',
  },
  subtitle: {
    color: colors.muted,
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: 0,
    marginTop: 7,
    textAlign: 'center',
  },
  card: {
    backgroundColor: colors.card,
    borderColor: colors.line,
    borderRadius: 18,
    borderWidth: 1,
    padding: 20,
    ...shadow,
  },
  sectionTitle: {
    color: '#68746A',
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 1.4,
    marginBottom: 6,
    textTransform: 'uppercase',
  },
  field: {
    marginTop: 18,
  },
  labelRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
    marginBottom: 10,
  },
  label: {
    color: '#5D675E',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0,
    marginBottom: 10,
  },
  inlineLabel: {
    marginBottom: 0,
  },
  optional: {
    backgroundColor: '#F0EDE7',
    borderRadius: 7,
    color: '#6E746B',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0,
    overflow: 'hidden',
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  input: {
    borderColor: '#D9DDD4',
    borderRadius: 15,
    borderWidth: 1,
    color: colors.text,
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: 0,
    minHeight: 58,
    paddingHorizontal: 16,
  },
  inputWithAction: {
    alignItems: 'center',
    borderColor: '#D9DDD4',
    borderRadius: 15,
    borderWidth: 1,
    flexDirection: 'row',
    minHeight: 58,
    paddingHorizontal: 16,
  },
  flexInput: {
    color: colors.text,
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: 0,
    minHeight: 56,
  },
  showText: {
    color: '#5D675E',
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 0,
  },
  divider: {
    backgroundColor: '#E5E8E1',
    height: 1,
    marginBottom: 16,
    marginTop: 30,
  },
  primaryButton: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 16,
    justifyContent: 'center',
    marginTop: 26,
    minHeight: 62,
  },
  disabledButton: {
    opacity: 0.72,
  },
  errorText: {
    color: '#B42318',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0,
    lineHeight: 20,
    marginTop: 16,
  },
  primaryText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 0,
  },
  altRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
    minHeight: 34,
  },
  altText: {
    color: colors.muted,
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: 0,
  },
  altLink: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 0,
  },
  guestButton: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    minHeight: 34,
  },
  guestText: {
    color: colors.primary,
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0,
  },
});
