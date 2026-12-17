import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Drop } from '@/components/drop';
import { Icon } from '@/components/icon';
import { Overlay } from '@/components/overlay';
import { Screen } from '@/components/screen';
import { Colors, Fonts, Radius, Shadow, Spacing } from '@/constants/theme';
import { borrowPools, cabins, notifications, type ShowerArea } from '@/data/mock';
import { useAppState } from '@/state/app-state';

type Popup = 'none' | 'area' | 'cabin' | 'borrow';

export default function HomeScreen() {
  const { user, weeklyStatus, stats, targetMinutes, bonusSeconds, borrowTime } = useAppState();
  const [popup, setPopup] = useState<Popup>('none');
  const [borrowed, setBorrowed] = useState<string>();
  const unread = notifications.filter((n) => n.unread).length;

  const startShower = (area: ShowerArea, cabin?: number) => {
    setPopup('none');
    router.push({ pathname: '/shower/active', params: { area, cabin: cabin ? String(cabin) : '' } });
  };

  const targetMin = Math.floor(targetMinutes);
  const targetSec = Math.round((targetMinutes - targetMin) * 60);
  const target = `${targetMin}.${String(targetSec).padStart(2, '0')}`;

  return (
    <Screen
      headerRight={
        <Pressable onPress={() => router.push('/notifications')} hitSlop={10} accessibilityLabel="Notifications">
          <Icon name="bell-outline" size={26} color={Colors.white} />
          {unread > 0 ? (
            <View
              style={{
                position: 'absolute',
                top: -2,
                right: -2,
                width: 10,
                height: 10,
                borderRadius: 5,
                backgroundColor: Colors.coral,
              }}
            />
          ) : null}
        </Pressable>
      }>
      <AppText variant="title" style={{ fontFamily: Fonts.semibold, fontSize: 22 }}>
        Hello, {user.firstName}!
      </AppText>

      <Card>
        <AppText variant="label">Weekly Status</AppText>
        <View style={{ flexDirection: 'row', gap: Spacing.sm, marginTop: Spacing.sm, flexWrap: 'wrap' }}>
          {weeklyStatus.map((s, i) => (
            <Drop key={i} state={s} size={44} />
          ))}
        </View>
      </Card>

      <View style={{ flexDirection: 'row', gap: Spacing.md }}>
        <Card style={{ flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 150 }}>
          <AppText variant="label" center>
            Next{'\n'}Target
          </AppText>
          <Icon name="timer-sand" size={22} color={Colors.coral} style={{ marginVertical: Spacing.xs }} />
          <View style={{ alignItems: 'center', justifyContent: 'center' }}>
            <AppText style={{ fontFamily: Fonts.semibold, fontSize: 24, color: Colors.text }}>{target}</AppText>
            <AppText style={{ fontFamily: Fonts.semibold, fontSize: 20, color: Colors.text }}>min</AppText>
          </View>
          {bonusSeconds > 0 ? (
            <AppText variant="caption" color={Colors.primaryDark}>
              +{bonusSeconds} sec borrowed
            </AppText>
          ) : null}
        </Card>
        <Card style={{ flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 150 }}>
          <View
            style={{
              width: 58,
              height: 58,
              borderRadius: 29,
              borderWidth: 3,
              borderColor: Colors.primarySoft,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: Colors.white,
            }}>
            <Icon name="water" size={30} color={Colors.primary} />
          </View>
          <AppText style={{ fontFamily: Fonts.semibold, fontSize: 17, color: Colors.primary, marginTop: Spacing.sm }} center>
            {stats.litersSaved} liters{'\n'}saved!
          </AppText>
        </Card>
      </View>

      <View style={{ flexDirection: 'row', gap: Spacing.md }}>
        <ActionTile label={'Shower\nActivation'} icon="shower-head" onPress={() => setPopup('area')} />
        <ActionTile label={'Borrow\nTime'} icon="timer-plus-outline" onPress={() => setPopup('borrow')} />
      </View>

      {/* Shower Selection */}
      <Overlay visible={popup === 'area'} onClose={() => setPopup('none')}>
        <AppText variant="subheading" center>
          Where are you showering?
        </AppText>
        <Button label="Common Shower Area" icon="account-group-outline" onPress={() => setPopup('cabin')} />
        <Button label="Private Shower Area" icon="door" variant="soft" onPress={() => startShower('private')} />
      </Overlay>

      {/* Cabin Selection */}
      <Overlay visible={popup === 'cabin'} onClose={() => setPopup('none')}>
        <AppText variant="subheading" center>
          Select your shower cabin.
        </AppText>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm, justifyContent: 'center' }}>
          {cabins.map((c) => (
            <Pressable
              key={c.id}
              disabled={c.busy}
              onPress={() => startShower('common', c.id)}
              style={({ pressed }) => ({
                width: 78,
                height: 64,
                borderRadius: Radius.md,
                backgroundColor: c.busy ? Colors.cabinBusy : pressed ? Colors.cabinGreenDark : Colors.cabinGreen,
                alignItems: 'center',
                justifyContent: 'center',
              })}>
              <AppText style={{ fontFamily: Fonts.semibold, color: Colors.white, textAlign: 'center' }}>
                {c.label.replace(' ', '\n')}
              </AppText>
            </Pressable>
          ))}
        </View>
        <AppText variant="caption" center>
          Dark cabins are in use right now.
        </AppText>
      </Overlay>

      {/* Borrow Time */}
      <Overlay
        visible={popup === 'borrow'}
        onClose={() => {
          setPopup('none');
          setBorrowed(undefined);
        }}>
        <AppText variant="subheading" center>
          Borrow extra shower time
        </AppText>
        {borrowed ? (
          <>
            <Icon name="check-circle" size={48} color={Colors.primary} style={{ alignSelf: 'center' }} />
            <AppText center>{borrowed}</AppText>
            <Button
              label="Done"
              onPress={() => {
                setPopup('none');
                setBorrowed(undefined);
              }}
            />
          </>
        ) : (
          <View style={{ flexDirection: 'row', gap: Spacing.md }}>
            {(['community', 'room'] as const).map((key) => {
              const pool = borrowPools[key];
              return (
                <Pressable
                  key={key}
                  onPress={() => {
                    borrowTime(pool.seconds);
                    setBorrowed(`${pool.seconds} seconds were added to your next shower from the ${pool.label}.`);
                  }}
                  style={({ pressed }) => ({
                    flex: 1,
                    height: 170,
                    borderRadius: 40,
                    backgroundColor: key === 'community' ? Colors.primary : Colors.primarySoft,
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingVertical: Spacing.lg,
                    opacity: pressed ? 0.8 : 1,
                  })}>
                  <AppText style={{ fontFamily: Fonts.semibold, color: Colors.white, textAlign: 'center' }}>
                    {pool.label.replace(' ', '\n')}
                  </AppText>
                  <View
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: 28,
                      backgroundColor: Colors.white,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                    <AppText style={{ fontFamily: Fonts.bold, fontSize: 13, color: Colors.text }}>{pool.seconds} sn</AppText>
                  </View>
                </Pressable>
              );
            })}
          </View>
        )}
      </Overlay>
    </Screen>
  );
}

function ActionTile({ label, icon, onPress }: { label: string; icon: string; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => ({
        flex: 1,
        height: 130,
        borderRadius: Radius.md,
        backgroundColor: pressed ? Colors.primaryDark : Colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        ...Shadow,
      })}>
      <View
        style={{
          width: 100,
          height: 100,
          borderRadius: 50,
          backgroundColor: 'rgba(255,255,255,0.25)',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <Icon name={icon} size={26} color={Colors.white} />
        <AppText style={{ fontFamily: Fonts.semibold, fontSize: 13, color: Colors.white, textAlign: 'center' }}>{label}</AppText>
      </View>
    </Pressable>
  );
}
