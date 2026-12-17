import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { AppText } from '@/components/app-text';
import { Avatar } from '@/components/avatar';
import { Button } from '@/components/button';
import { Field } from '@/components/field';
import { Screen } from '@/components/screen';
import { Segmented } from '@/components/segmented';
import { SetupSteps } from '@/components/setup-steps';
import { Spacing } from '@/constants/theme';
import { useAppState } from '@/state/app-state';

export default function SetupProfileScreen() {
  const { user, updateUser } = useAppState();
  const [form, setForm] = useState(user);
  const set = (key: keyof typeof form) => (value: string) => setForm((f) => ({ ...f, [key]: value }));
  const valid = form.firstName.trim() && form.lastName.trim() && form.room.trim() && form.floor.trim();

  return (
    <Screen title="Create your profile" onBack={() => router.back()}>
      <SetupSteps active={0} />
      <View style={{ alignItems: 'center', marginVertical: Spacing.sm }}>
        <Avatar name={`${form.firstName || '?'} ${form.lastName || ''}`} size={90} />
      </View>
      <View style={{ flexDirection: 'row', gap: Spacing.md }}>
        <Field label="Name" value={form.firstName} onChangeText={set('firstName')} />
        <Field label="Surname" value={form.lastName} onChangeText={set('lastName')} />
      </View>
      <Field label="Dormitory" value={form.dormitory} onChangeText={set('dormitory')} />
      <View style={{ flexDirection: 'row', gap: Spacing.md }}>
        <Field label="Floor" value={form.floor} onChangeText={set('floor')} keyboardType="number-pad" />
        <Field label="Room number" value={form.room} onChangeText={set('room')} keyboardType="number-pad" />
      </View>
      <AppText variant="caption">Bathroom type</AppText>
      <Segmented
        options={[
          { value: 'Private', label: 'Private' },
          { value: 'Common', label: 'Common' },
        ]}
        value={form.bathroomType}
        onChange={(v) => setForm((f) => ({ ...f, bathroomType: v }))}
      />
      <Button
        label="Continue"
        disabled={!valid}
        onPress={() => {
          updateUser(form);
          router.push('/setup/pair');
        }}
        style={{ marginTop: Spacing.md }}
      />
    </Screen>
  );
}
