import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Button, Input } from '../components/UI';
import { colors } from '../theme';

export default function SignupScreen({ navigation }) {
  const [show, setShow] = useState(false);
  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={st.wrap} keyboardShouldPersistTaps="handled">
      <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginBottom: 18 }}>
        <Ionicons name="arrow-back" size={24} color={colors.ink} />
      </TouchableOpacity>
      <Text style={st.title}>Create your account</Text>
      <Text style={st.sub}>Set up SmartStock for your shop in a minute.</Text>

      <View style={{ marginTop: 26 }}>
        <Input label="Your name" icon="person-outline" placeholder="e.g. M. Maaz" />
        <Input label="Shop name" icon="storefront-outline" placeholder="e.g. Maaz General Store" />
        <Input label="Email" icon="mail-outline" placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" />
        <Input
          label="Password"
          icon="lock-closed-outline"
          placeholder="At least 6 characters"
          secureTextEntry={!show}
          right={
            <TouchableOpacity onPress={() => setShow(!show)}>
              <Ionicons name={show ? 'eye-off-outline' : 'eye-outline'} size={20} color={colors.muted} />
            </TouchableOpacity>
          }
        />
        <Input label="Confirm password" icon="lock-closed-outline" placeholder="Re-enter your password" secureTextEntry={!show} />
        <Button label="Sign up" onPress={() => navigation.replace('Main')} style={{ marginTop: 6 }} />
      </View>

      <View style={st.row}>
        <Text style={{ color: colors.muted }}>Already have an account? </Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={{ color: colors.primary, fontWeight: '700' }}>Log in</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const st = StyleSheet.create({
  wrap: { padding: 24, paddingTop: 56 },
  title: { fontSize: 28, fontWeight: '800', color: colors.ink },
  sub: { fontSize: 15, color: colors.muted, marginTop: 6 },
  row: { flexDirection: 'row', justifyContent: 'center', marginTop: 26 },
});
