import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card, Badge, Button } from '../components/UI';
import { colors } from '../theme';
import { products, sales, isLow, rs } from '../data';

function Stat({ icon, label, value, tone = colors.primary, soft = colors.primarySoft }) {
  return (
    <Card style={st.stat}>
      <View style={[st.iconBox, { backgroundColor: soft }]}>
        <Ionicons name={icon} size={20} color={tone} />
      </View>
      <Text style={st.value}>{value}</Text>
      <Text style={st.label}>{label}</Text>
    </Card>
  );
}

export default function DashboardScreen({ navigation }) {
  const low = products.filter(isLow);
  const units = products.reduce((a, p) => a + p.qty, 0);
  const today = sales.filter((x) => x.time.startsWith('Today')).reduce((a, x) => a + x.total, 0);

  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={{ padding: 20, paddingTop: 56 }}>
      <Text style={st.hello}>Good afternoon, Maaz</Text>
      <Text style={st.shop}>Maaz General Store</Text>

      <View style={st.grid}>
        <Stat icon="cube-outline" label="Products" value={products.length} />
        <Stat icon="layers-outline" label="Units in stock" value={units} />
        <Stat icon="cash-outline" label="Sales today" value={rs(today)} />
        <Stat icon="alert-circle-outline" label="Low stock" value={low.length} tone={colors.warn} soft={colors.warnSoft} />
      </View>

      <View style={st.head}>
        <Text style={st.h2}>Running low</Text>
        <Text style={{ color: colors.primary, fontWeight: '600' }} onPress={() => navigation.navigate('Products')}>See all</Text>
      </View>

      <Card style={{ padding: 0 }}>
        {low.map((p, i) => (
          <View key={p.id} style={[st.row, i > 0 && st.border]}>
            <View style={{ flex: 1 }}>
              <Text style={st.name}>{p.name}</Text>
              <Text style={st.meta}>Minimum {p.min}</Text>
            </View>
            <Badge text={`${p.qty} left`} tone={p.qty <= p.min / 2 ? 'danger' : 'warn'} />
          </View>
        ))}
      </Card>

      <View style={{ flexDirection: 'row', marginTop: 20 }}>
        <Button label="Record sale" icon="cart-outline" onPress={() => navigation.navigate('Sales')} style={{ flex: 1, marginRight: 10 }} />
        <Button label="Add product" icon="add" variant="outline" onPress={() => navigation.navigate('AddProduct')} style={{ flex: 1 }} />
      </View>
    </ScrollView>
  );
}

const st = StyleSheet.create({
  hello: { fontSize: 14, color: colors.muted },
  shop: { fontSize: 26, fontWeight: '800', color: colors.ink, marginBottom: 18 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  stat: { width: '48%', marginBottom: 12 },
  iconBox: { width: 38, height: 38, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  value: { fontSize: 22, fontWeight: '800', color: colors.ink },
  label: { fontSize: 13, color: colors.muted, marginTop: 2 },
  head: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10, marginBottom: 10 },
  h2: { fontSize: 18, fontWeight: '700', color: colors.ink },
  row: { flexDirection: 'row', alignItems: 'center', padding: 14 },
  border: { borderTopWidth: 1, borderTopColor: colors.line },
  name: { fontSize: 15, fontWeight: '600', color: colors.ink },
  meta: { fontSize: 12, color: colors.muted, marginTop: 2 },
});
