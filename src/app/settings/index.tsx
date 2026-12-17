import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { Field } from '@/components/field';
import { ProfileHeader } from '@/components/profile-header';
import { Screen } from '@/components/screen';
import { Colors, Spacing } from '@/constants/theme';
import { useAppState } from '@/state/app-state';

export default function SettingsScreen() {
  const { user, updateUser } = useAppState();
  const [form, setForm] = useState(user);
  const [saved, setSaved] = useState(false);
  const set = (key: keyof typeof form) => (value: string) => {
    setSaved(false);
    setForm((f) => ({ ...f, [key]: value }));
  };

  return (
    <Screen title="Settings" onBack={() => router.back()}>
      <ProfileHeader />
      <View style={{ flexDirection: 'row', gap: Spacing.md }}>
        <Field label="Name" value={form.firstName} onChangeText={set('firstName')} />
        <Field label="Surname" value={form.lastName} onChangeText={set('lastName')} />
      </View>
      <View style={{ flexDirection: 'row', gap: Spacing.md }}>
        <Field label="Date of birth" value={form.birthDate} onChangeText={set('birthDate')} />
        <Field label="Place of birth" value={form.city} onChangeText={set('city')} />
      </View>
      <View style={{ flexDirection: 'row', gap: Spacing.md }}>
        <Field label="Room number" value={form.room} onChangeText={set('room')} keyboardType="number-pad" />
        <Field label="Floor" value={form.floor} onChangeText={set('floor')} keyboardType="number-pad" />
        <Field label="Bathroom type" value={form.bathroomType} editable={false} />
      </View>
      <Field label="Dormitory" value={form.dormitory} onChangeText={set('dormitory')} />

      <Button
        label={saved ? 'Saved' : 'Save changes'}
        icon={saved ? 'check' : 'content-save-outline'}
        onPress={() => {
          updateUser(form);
          setSaved(true);
        }}
      />
      <Button label="Connection History" variant="outline" onPress={() => router.push('/settings/connections')} />
      <Button label="Change Connected Room" variant="danger" onPress={() => router.push('/setup/assign')} />
      <AppText variant="caption" center color={Colors.textMuted}>
        HydraLink v1.0 · Demo data
      </AppText>
    </Screen>
  );
}
