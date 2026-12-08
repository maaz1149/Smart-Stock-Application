import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card, Button, Title } from '../components/UI';
import { colors } from '../theme';
import { products, rs } from '../data';

export default function SalesScreen() {
  const [selected, setSelected] = useState(products[1]);
  const [qty, setQty] = useState(2);
  const tooMany = qty > selected.qty;

  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={{ padding: 20, paddingTop: 56 }}>
      <Title sub="Pick a product, enter the quantity, confirm">New sale</Title>

      <Text style={st.h}>Product</Text>
      {products.slice(0, 6).map((p) => {
        const on = p.id === selected.id;
        return (
          <TouchableOpacity key={p.id} onPress={() => { setSelected(p); setQty(1); }}>
            <Card style={[st.item, on && st.itemOn]}>
              <View style={{ flex: 1 }}>
                <Text style={st.name}>{p.name}</Text>
                <Text style={st.meta}>{rs(p.price)} · {p.qty} in stock</Text>
              </View>
              <Ionicons name={on ? 'radio-button-on' : 'radio-button-off'} size={22} color={on ? colors.primary : colors.muted} />
            </Card>
          </TouchableOpacity>
        );
      })}

      <Text style={[st.h, { marginTop: 14 }]}>Quantity sold</Text>
      <Card style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <TouchableOpacity style={st.step} onPress={() => setQty(Math.max(1, qty - 1))}>
          <Ionicons name="remove" size={22} color={colors.primary} />
        </TouchableOpacity>
        <Text style={st.qty}>{qty}</Text>
        <TouchableOpacity style={st.step} onPress={() => setQty(qty + 1)}>
          <Ionicons name="add" size={22} color={colors.primary} />
        </TouchableOpacity>
      </Card>

      {tooMany && (
        <View style={st.error}>
          <Ionicons name="alert-circle" size={18} color={colors.danger} />
          <Text style={{ color: colors.danger, marginLeft: 8, flex: 1 }}>
            Only {selected.qty} {selected.name} in stock. Lower the quantity to continue.
          </Text>
        </View>
      )}

      <Card style={{ marginTop: 16, flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text style={{ fontSize: 15, color: colors.muted }}>Total</Text>
        <Text style={{ fontSize: 20, fontWeight: '800', color: colors.ink }}>{rs(selected.price * qty)}</Text>
      </Card>

      <Button label="Confirm sale" icon="checkmark" onPress={() => {}} style={[{ marginTop: 16 }, tooMany && { opacity: 0.4 }]} />
    </ScrollView>
  );
}

const st = StyleSheet.create({
  h: { fontSize: 14, fontWeight: '700', color: colors.ink, marginBottom: 8 },
  item: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  itemOn: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  name: { fontSize: 15, fontWeight: '600', color: colors.ink },
  meta: { fontSize: 12, color: colors.muted, marginTop: 2 },
  step: { width: 44, height: 44, borderRadius: 12, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  qty: { fontSize: 28, fontWeight: '800', color: colors.ink },
  error: { flexDirection: 'row', backgroundColor: colors.dangerSoft, padding: 12, borderRadius: 10, marginTop: 12 },
});
