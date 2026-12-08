import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Button, Input } from '../components/UI';
import { colors } from '../theme';

export default function LoginScreen({ navigation }) {
  const [show, setShow] = useState(false);
  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={st.wrap} keyboardShouldPersistTaps="handled">
      <View style={st.logo}>
        <Ionicons name="storefront" size={34} color="#fff" />
      </View>
      <Text style={st.brand}>SmartStock</Text>
      <Text style={st.tag}>Keep track of your shop's stock and sales.</Text>

      <View style={{ marginTop: 32 }}>
        <Input label="Email" icon="mail-outline" placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" />
        <Input
          label="Password"
          icon="lock-closed-outline"
          placeholder="Enter your password"
          secureTextEntry={!show}
          right={
            <TouchableOpacity onPress={() => setShow(!show)}>
              <Ionicons name={show ? 'eye-off-outline' : 'eye-outline'} size={20} color={colors.muted} />
            </TouchableOpacity>
          }
        />
        <TouchableOpacity style={{ alignSelf: 'flex-end', marginBottom: 20 }}>
          <Text style={{ color: colors.primary, fontWeight: '600' }}>Forgot password?</Text>
        </TouchableOpacity>
        <Button label="Log in" onPress={() => navigation.replace('Main')} />
      </View>

      <View style={st.row}>
        <Text style={{ color: colors.muted }}>New to SmartStock? </Text>
        <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
          <Text style={{ color: colors.primary, fontWeight: '700' }}>Create an account</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const st = StyleSheet.create({
  wrap: { padding: 24, paddingTop: 90 },
  logo: {
    width: 68, height: 68, borderRadius: 20, backgroundColor: colors.primary,
    alignItems: 'center', justifyContent: 'center', marginBottom: 18,
  },
  brand: { fontSize: 32, fontWeight: '800', color: colors.ink },
  tag: { fontSize: 15, color: colors.muted, marginTop: 6 },
  row: { flexDirection: 'row', justifyContent: 'center', marginTop: 28 },
});
