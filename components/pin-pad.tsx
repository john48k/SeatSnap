import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';
import { Fonts } from '@/constants/Typography';

interface PinPadProps {
  pin: string;
  maxLength: number;
  onPress: (digit: string) => void;
  onDelete: () => void;
  error?: boolean;
}

export function PinPad({ pin, maxLength, onPress, onDelete, error }: PinPadProps) {
  const rows = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    ['', '0', 'delete'],
  ];

  return (
    <View style={{ gap: 20, alignItems: 'center' }}>
      {/* PIN dots */}
      <View style={{ flexDirection: 'row', gap: 14, marginBottom: 8 }}>
        {Array.from({ length: maxLength }).map((_, i) => (
          <View
            key={i}
            style={{
              width: 16,
              height: 16,
              borderRadius: 8,
              backgroundColor:
                i < pin.length
                  ? error
                    ? Colors.full
                    : Colors.textInverse
                  : 'transparent',
              borderWidth: 2,
              borderColor: error
                ? Colors.full
                : i < pin.length
                  ? Colors.textInverse
                  : Colors.darkBorder,
            }}
          />
        ))}
      </View>

      {error && (
        <Text
          style={{
            fontFamily: Fonts.medium,
            fontSize: 13,
            color: Colors.full,
            marginTop: -8,
          }}
        >
          Incorrect PIN. Try again.
        </Text>
      )}

      {/* Keypad */}
      <View style={{ gap: 12, width: '100%', maxWidth: 280 }}>
        {rows.map((row, rowIndex) => (
          <View
            key={rowIndex}
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              gap: 16,
            }}
          >
            {row.map((key) => {
              if (key === '') {
                return <View key="empty" style={{ width: 72, height: 56 }} />;
              }

              if (key === 'delete') {
                return (
                  <Pressable
                    key="delete"
                    onPress={onDelete}
                    style={({ pressed }) => ({
                      width: 72,
                      height: 56,
                      borderRadius: 14,
                      borderCurve: 'continuous',
                      alignItems: 'center',
                      justifyContent: 'center',
                      opacity: pressed ? 0.6 : 1,
                    })}
                  >
                    <Ionicons
                      name="backspace-outline"
                      size={26}
                      color={Colors.darkTextSecondary}
                    />
                  </Pressable>
                );
              }

              return (
                <Pressable
                  key={key}
                  onPress={() => onPress(key)}
                  style={({ pressed }) => ({
                    width: 72,
                    height: 56,
                    borderRadius: 14,
                    borderCurve: 'continuous',
                    backgroundColor: pressed
                      ? Colors.darkBorder
                      : Colors.darkSurfaceLight,
                    alignItems: 'center',
                    justifyContent: 'center',
                  })}
                >
                  <Text
                    style={{
                      fontFamily: Fonts.semiBold,
                      fontSize: 24,
                      color: Colors.darkText,
                    }}
                  >
                    {key}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        ))}
      </View>
    </View>
  );
}
