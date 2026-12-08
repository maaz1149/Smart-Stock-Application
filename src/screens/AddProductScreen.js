import React, { useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Button, Chip, Input } from '../components/UI';
import { colors } from '../theme';
import { categories } from '../data';

export default function AddProductScreen({ navigation, route }) {
  const p = route.params?.product;
  const [cat, setCat] = useState(p?.category || categories[0].name);

  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled">
      <Input label="Product name" placeholder="e.g. Sugar 1kg" defaultValue={p?.name} />
      <Input label="Price (Rs)" placeholder="0" keyboardType="numeric" defaultValue={p ? String(p.price) : ''} />
      <Input label="Quantity in stock" placeholder="0" keyboardType="numeric" defaultValue={p ? String(p.qty) : ''} />
      <Input label="Minimum stock level" placeholder="Warn me when stock reaches this" keyboardType="numeric" defaultValue={p ? String(p.min) : ''} />

      <Text style={{ fontSize: 13, fontWeight: '600', color: colors.ink, marginBottom: 8 }}>Category</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 24 }}>
        {categories.map((c) => (
          <View key={c.id} style={{ marginBottom: 8 }}>
            <Chip label={c.name} active={cat === c.name} onPress={() => setCat(c.name)} />
          </View>
        ))}
      </View>

      <Button label={p ? 'Save changes' : 'Add product'} onPress={() => navigation.goBack()} />
      <Button label="Cancel" variant="outline" onPress={() => navigation.goBack()} style={{ marginTop: 10 }} />
    </ScrollView>
  );
}
