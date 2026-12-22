/**
 * BannerAdBar — thin, always-safe wrapper around the native BannerAd.
 *
 * Returns null when:
 *  • Running in Expo Go (native module isn't loaded)
 *  • The react-native-google-mobile-ads BannerAd primitive is missing
 *
 * Returns a fully-styled AdMob banner in dev builds (test IDs) or
 * production builds (real unit IDs from .env, or test fallback).
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { adsAvailable, getUnitId, getBannerPrimitives } from './AdService';

const BannerAdBar = ({ containerStyle }) => {
  if (!adsAvailable()) return null;

  const { BannerAd, BannerAdSize } = getBannerPrimitives();
  if (!BannerAd || !BannerAdSize) return null;

  const unitId = getUnitId('banner');
  if (!unitId) return null;

  return (
    <View style={[styles.wrap, containerStyle]}>
      <BannerAd
        unitId={unitId}
        size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
        requestOptions={{ requestNonPersonalizedAdsOnly: true }}
        onAdFailedToLoad={(err) => console.warn('[Banner] load failed:', err?.message)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    alignItems:     'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
});

export default BannerAdBar;
