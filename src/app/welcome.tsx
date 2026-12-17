import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/app-text';
import { Button } from '@/components/button';
import { Icon } from '@/components/icon';
import { StepDots } from '@/components/step-dots';
import { Colors, Fonts, Spacing } from '@/constants/theme';
import { onboardingSlides } from '@/data/mock';
import { useAppState } from '@/state/app-state';

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();
  const { finishOnboarding } = useAppState();
  const [index, setIndex] = useState(0);
  const slide = onboardingSlides[index];
  const last = index === onboardingSlides.length - 1;

  return (
    <View style={{ flex: 1, backgroundColor: Colors.primary, paddingTop: insets.top, paddingBottom: insets.bottom + Spacing.lg }}>
      <Pressable
        onPress={() => {
          finishOnboarding();
          router.replace('/');
        }}
        style={{ alignSelf: 'flex-end', padding: Spacing.lg }}>
        <AppText style={{ fontFamily: Fonts.semibold, color: Colors.white }}>Skip demo setup</AppText>
      </Pressable>

      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: Spacing.xl, gap: Spacing.lg }}>
        <View
          style={{
            width: 180,
            height: 180,
            borderRadius: 90,
            backgroundColor: 'rgba(255,255,255,0.25)',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <View
            style={{
              width: 130,
              height: 130,
              borderRadius: 65,
              backgroundColor: Colors.white,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Icon name={slide.icon} size={70} color={Colors.primary} />
          </View>
        </View>
        {index === 1 ? (
          <View style={{ flexDirection: 'row', gap: Spacing.md }}>
            {[Colors.iceBlue, Colors.amber, Colors.coral].map((c) => (
              <View key={c} style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: c, borderWidth: 2, borderColor: Colors.white }} />
            ))}
          </View>
        ) : null}
        <AppText style={{ fontFamily: Fonts.bold, fontSize: 28, color: Colors.white, textAlign: 'center' }}>{slide.title}</AppText>
        <AppText style={{ fontFamily: Fonts.medium, fontSize: 16, color: Colors.white, textAlign: 'center', lineHeight: 23 }}>
          {slide.body}
        </AppText>
      </View>

      <View style={{ paddingHorizontal: Spacing.xl, gap: Spacing.lg }}>
        <StepDots count={onboardingSlides.length} active={index} color={Colors.white} inactiveColor="rgba(255,255,255,0.45)" />
        <Button
          label={last ? 'Get started' : 'Next'}
          variant="outline"
          onPress={() => (last ? router.push('/setup/profile') : setIndex((i) => i + 1))}
        />
      </View>
    </View>
  );
}
