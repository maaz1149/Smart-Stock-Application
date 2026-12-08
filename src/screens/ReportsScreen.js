import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { Card, Chip, Title } from '../components/UI';
import { colors } from '../theme';
import { sales, rs } from '../data';

export default function ReportsScreen() {
  const [range, setRange] = useState('Daily');
  const total = sales.reduce((a, x) => a + x.total, 0);

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg, paddingHorizontal: 20, paddingTop: 56 }}>
      <Title sub="Sales summaries and history">Reports</Title>

      <View style={{ flexDirection: 'row', marginBottom: 14 }}>
        {['Daily', 'Monthly'].map((r) => (
          <Chip key={r} label={r} active={range === r} onPress={() => setRange(r)} />
        ))}
      </View>

      <Card style={{ backgroundColor: colors.primary, borderColor: colors.primary, marginBottom: 16 }}>
        <Text style={{ color: '#CFE9E0', fontSize: 13 }}>{range === 'Daily' ? 'Sales today' : 'Sales this month'}</Text>
        <Text style={{ color: '#fff', fontSize: 30, fontWeight: '800', marginTop: 4 }}>
          {rs(range === 'Daily' ? 1800 : total * 6)}
        </Text>
        <Text style={{ color: '#CFE9E0', fontSize: 13, marginTop: 4 }}>
          {range === 'Daily' ? '3 transactions' : '31 transactions'}
        </Text>
      </Card>

      <Text style={st.h}>Sales history</Text>
      <FlatList
        data={sales}
        keyExtractor={(x) => x.id}
        contentContainerStyle={{ paddingBottom: 30 }}
        renderItem={({ item }) => (
          <Card style={st.item}>
            <View style={{ flex: 1 }}>
              <Text style={st.name}>{item.product}</Text>
              <Text style={st.meta}>{item.qty} sold · {item.time}</Text>
            </View>
            <Text style={st.amt}>{rs(item.total)}</Text>
          </Card>
        )}
      />
    </View>
  );
}

const st = StyleSheet.create({
  h: { fontSize: 18, fontWeight: '700', color: colors.ink, marginBottom: 10 },
  item: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  name: { fontSize: 15, fontWeight: '600', color: colors.ink },
  meta: { fontSize: 12, color: colors.muted, marginTop: 2 },
  amt: { fontSize: 15, fontWeight: '800', color: colors.primary },
});
