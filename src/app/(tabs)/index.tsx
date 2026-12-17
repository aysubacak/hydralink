import { router } from 'expo-router';
import { useCallback, useState } from 'react';
import { Image, Pressable, View } from 'react-native';

import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { PressableCard } from '@/components/pressable-card';
import { Drop } from '@/components/drop';
import { Icon } from '@/components/icon';
import { MessagePopup } from '@/components/message-popup';
import { Overlay } from '@/components/overlay';
import { Screen } from '@/components/screen';
import { Images } from '@/constants/images';
import { Colors, Fonts, Radius, Shadow, Spacing } from '@/constants/theme';
import { borrowPools, cabins, messages, notifications, type PoolKey, type ShowerArea } from '@/data/mock';
import { faucetUsage } from '@/data/mock';
import { formatMinSec } from '@/lib/light';
import { useAppState } from '@/state/app-state';

type Popup = 'none' | 'area' | 'cabin' | 'borrow';

export default function HomeScreen() {
  const { user, weeklyStatus, stats, targetSeconds, bonusSeconds, poolMinutes, borrowTime } = useAppState();
  const [popup, setPopup] = useState<Popup>('none');
  const [toast, setToast] = useState<{ text: string; color?: string; then?: () => void }>();
  const unread = notifications.filter((n) => n.unread).length;

  // Show "Connected!" first, then open the live shower screen.
  const startShower = (area: ShowerArea, cabin?: number) => {
    setPopup('none');
    setToast({
      text: messages.connected,
      color: Colors.primary,
      then: () => router.push({ pathname: '/shower/active', params: { area, cabin: cabin ? String(cabin) : '' } }),
    });
  };

  const borrowFrom = (pool: PoolKey) => {
    const minutes = borrowTime(pool);
    setPopup('none');
    setToast({
      text: minutes > 0 ? borrowPools[pool].message.replace('{n}', String(minutes)) : messages.alreadyBorrowed,
      color: minutes > 0 ? Colors.primary : Colors.coral,
    });
  };

  const closeToast = useCallback(() => {
    const next = toast?.then;
    setToast(undefined);
    next?.();
  }, [toast]);

  // Shown as "16.30" like in the design. No target yet = the first shower records a baseline.
  const target = targetSeconds === undefined ? undefined : formatMinSec(targetSeconds).replace(':', '.');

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
      <AppText variant="title">
        Hello, {user.firstName}!
      </AppText>

      <Card>
        <AppText variant="label" style={{ fontSize: 18 }}>
          Weekly Status
        </AppText>
        <View style={{ flexDirection: 'row', gap: Spacing.lg, marginTop: Spacing.md, flexWrap: 'wrap' }}>
          {weeklyStatus.map((s, i) => (
            <Drop key={i} state={s} size={68} />
          ))}
        </View>
      </Card>

      <View style={{ flexDirection: 'row', gap: Spacing.md }}>
        <PressableCard onPress={() => router.push('/stats')} accessibilityLabel="Next target" style={{ flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 180 }}>
          <AppText variant="label" center style={{ fontSize: 20 }}>
            Next{'\n'}Target
          </AppText>
          <View style={{ alignItems: 'center', justifyContent: 'center', height: 104, marginTop: Spacing.xs }}>
            <Image source={Images.hourglass} style={{ position: 'absolute', width: 72, height: 104, opacity: 0.3 }} resizeMode="contain" />
            {target ? (
              <>
                <AppText style={{ fontFamily: Fonts.bold, fontSize: 30, lineHeight: 36, color: Colors.text }}>{target}</AppText>
                <AppText style={{ fontFamily: Fonts.bold, fontSize: 30, lineHeight: 36, color: Colors.text }}>min</AppText>
              </>
            ) : (
              <AppText style={{ fontFamily: Fonts.bold, fontSize: 18, lineHeight: 24, color: Colors.text, textAlign: 'center' }}>
                First shower{'\n'}sets it
              </AppText>
            )}
          </View>
          {bonusSeconds > 0 ? (
            <AppText variant="caption" color={Colors.primaryDark}>
              +{Math.round(bonusSeconds / 60)} min borrowed
            </AppText>
          ) : null}
        </PressableCard>
        <PressableCard onPress={() => router.push('/stats')} accessibilityLabel="Water saved" style={{ flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 180 }}>
          <View
            style={{
              width: 89,
              height: 89,
              borderRadius: 45,
              borderWidth: 5,
              borderColor: '#B9B9B9',
              borderRightColor: Colors.primary,
              borderTopColor: Colors.primary,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: Colors.white,
            }}>
            <Image source={Images.dropBlue} style={{ width: 29, height: 41 }} resizeMode="contain" />
          </View>
          <AppText style={{ fontFamily: Fonts.semibold, fontSize: 22, color: Colors.primary, marginTop: Spacing.sm }} center>
            {stats.litersSaved} liters{'\n'}saved!
          </AppText>
        </PressableCard>
      </View>

      <View style={{ flexDirection: 'row', gap: Spacing.md }}>
        <ActionTile label={'Shower\nActivation'} onPress={() => setPopup('area')} />
        <ActionTile label={'Borrow\nTime'} onPress={() => setPopup('borrow')} />
      </View>

      <PressableCard
        onPress={() => router.push('/stats')}
        accessibilityLabel="Faucet use today"
        style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.md }}>
        <AppText variant="label" style={{ fontSize: 15 }}>
          Faucets{'\n'}today
        </AppText>
        {(['bathroom', 'kitchen'] as const).map((k) => (
          <View key={k} style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Icon name={faucetUsage[k].icon} size={24} color={Colors.primary} />
            <View>
              <AppText style={{ fontFamily: Fonts.bold, fontSize: 18, color: Colors.text }}>{faucetUsage[k].today} L</AppText>
              <AppText variant="caption">{k === 'bathroom' ? 'Sinks' : 'Kitchen'}</AppText>
            </View>
          </View>
        ))}
      </PressableCard>

      {/* Shower Selection */}
      <Overlay visible={popup === 'area'} onClose={() => setPopup('none')}>
        <Button label="Common Shower Area" onPress={() => setPopup('cabin')} />
        <Button label="Private Shower Area" variant="soft" onPress={() => startShower('private')} />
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
              onPress={() =>
                c.busy ? setToast({ text: messages.cabinBusy, color: Colors.coral }) : startShower('common', c.id)
              }
              style={({ pressed }) => ({
                width: 72,
                height: 72,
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
      <Overlay visible={popup === 'borrow'} onClose={() => setPopup('none')}>
        <View style={{ flexDirection: 'row', gap: Spacing.xl, justifyContent: 'center' }}>
          {(['community', 'room'] as const).map((key) => {
            const pool = borrowPools[key];
            return (
              <Pressable
                key={key}
                onPress={() => borrowFrom(key)}
                accessibilityLabel={`Borrow from ${pool.label}`}
                style={({ pressed }) => ({
                  width: 96,
                  height: 172,
                  borderRadius: 48,
                  backgroundColor: key === 'community' ? Colors.primary : Colors.primarySoft,
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingVertical: Spacing.lg,
                  opacity: pressed ? 0.8 : 1,
                  ...Shadow,
                })}>
                <AppText style={{ fontFamily: Fonts.semibold, fontSize: 14, color: Colors.white, textAlign: 'center' }}>
                  {pool.label.replace(' ', '\n')}
                </AppText>
                <View
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: 30,
                    backgroundColor: Colors.white,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                  <AppText style={{ fontFamily: Fonts.bold, fontSize: 13, color: Colors.text }}>{poolMinutes[key]} dk</AppText>
                </View>
              </Pressable>
            );
          })}
        </View>
      </Overlay>

      <MessagePopup message={toast?.text} color={toast?.color} onDone={closeToast} />
    </Screen>
  );
}

function ActionTile({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => ({
        flex: 1,
        height: 126,
        borderRadius: Radius.md,
        backgroundColor: pressed ? Colors.primary : Colors.primarySoft,
        alignItems: 'center',
        justifyContent: 'center',
        ...Shadow,
      })}>
      <View
        style={{
          width: 110,
          height: 110,
          borderRadius: 55,
          backgroundColor: Colors.actionCircle,
          alignItems: 'center',
          justifyContent: 'center',
          ...Shadow,
        }}>
        <AppText style={{ fontFamily: Fonts.medium, fontSize: 18, color: Colors.white, textAlign: 'center', lineHeight: 22 }}>
          {label}
        </AppText>
      </View>
    </Pressable>
  );
}
