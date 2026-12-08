import React, { useState } from 'react';
import { View, Text, FlatList, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card, Badge, Chip, Input, Title } from '../components/UI';
import { colors } from '../theme';
import { products, categories, isLow, rs } from '../data';

export default function ProductsScreen({ navigation }) {
  const [cat, setCat] = useState('All');
  const list = cat === 'All' ? products : products.filter((p) => p.category === cat);

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={{ paddingHorizontal: 20, paddingTop: 56 }}>
        <Title sub={`${products.length} products in your shop`}>Products</Title>
        <Input icon="search-outline" placeholder="Search products" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12 }}>
          {['All', ...categories.map((c) => c.name)].map((n) => (
            <Chip key={n} label={n} active={cat === n} onPress={() => setCat(n)} />
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={list}
        keyExtractor={(p) => p.id}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 100 }}
        renderItem={({ item: p }) => (
          <Card style={st.item}>
            <View style={{ flex: 1 }}>
              <Text style={st.name}>{p.name}</Text>
              <Text style={st.meta}>{p.category} · {rs(p.price)}</Text>
              <View style={{ flexDirection: 'row', marginTop: 8 }}>
                <Badge text={`${p.qty} in stock`} tone={isLow(p) ? 'warn' : 'ok'} />
                {isLow(p) && <Text style={st.low}>Low stock</Text>}
              </View>
            </View>
            <TouchableOpacity style={st.icon} onPress={() => navigation.navigate('AddProduct', { product: p })}>
              <Ionicons name="create-outline" size={20} color={colors.primary} />
            </TouchableOpacity>
            <TouchableOpacity style={st.icon}>
              <Ionicons name="trash-outline" size={20} color={colors.danger} />
            </TouchableOpacity>
          </Card>
        )}
      />

      <TouchableOpacity style={st.fab} onPress={() => navigation.navigate('AddProduct')}>
        <Ionicons name="add" size={28} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const st = StyleSheet.create({
  item: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  name: { fontSize: 16, fontWeight: '700', color: colors.ink },
  meta: { fontSize: 13, color: colors.muted, marginTop: 2 },
  low: { fontSize: 12, color: colors.warn, marginLeft: 8, alignSelf: 'center' },
  icon: { padding: 8, marginLeft: 2 },
  fab: {
    position: 'absolute', right: 20, bottom: 24, width: 56, height: 56, borderRadius: 28,
    backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', elevation: 4,
  },
});
