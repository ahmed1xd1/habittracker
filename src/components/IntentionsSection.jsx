import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Keyboard,
} from 'react-native';
import { BookOpen, Plus, Trash2, Pencil } from 'lucide-react-native';

const IntentionsSection = ({
  currT,
  monthIntentions,
  addIntention,
  deleteIntention,
  isDarkMode,
}) => {
  const [inputText, setInputText] = useState('');
  const [isInputVisible, setIsInputVisible] = useState(false);
  const inputRef = useRef(null);

  const handleSave = () => {
    if (!inputText.trim()) {
      setIsInputVisible(false);
      return;
    }
    addIntention(inputText.trim());
    setInputText('');
    setIsInputVisible(false);
    Keyboard.dismiss();
  };

  const handleShowInput = () => {
    setIsInputVisible(true);
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const handleCancel = () => {
    setInputText('');
    setIsInputVisible(false);
    Keyboard.dismiss();
  };

  const gold = isDarkMode ? '#daba6a' : '#c49a45';
  const bg = isDarkMode ? '#1c1917' : '#ffffff';
  const border = isDarkMode ? '#44403c' : '#e8e4de';
  const textColor = isDarkMode ? '#e7e5e4' : '#3d2f24';
  const subText = isDarkMode ? '#a8a29e' : '#9e8e7e';
  const inputBg = isDarkMode ? '#292524' : '#f9f7f4';

  return (
    <View className="mb-5">
      {/* Header */}
      <View className="flex-row items-center justify-between mb-3">
        <View className="flex-row items-center gap-2">
          <BookOpen size={14} color={gold} />
          <Text style={{ color: gold, fontSize: 11, fontWeight: '700', letterSpacing: 0.5 }}>
            {currT.intentionsTitle}
          </Text>
        </View>
        {/* Add button in header */}
        {!isInputVisible && (
          <TouchableOpacity
            onPress={handleShowInput}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            style={{
              backgroundColor: isDarkMode ? '#292524' : '#f4f0ea',
              borderRadius: 8,
              paddingHorizontal: 10,
              paddingVertical: 5,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 4,
              borderWidth: 1,
              borderColor: border,
            }}
          >
            <Plus size={12} color={gold} />
            <Text style={{ fontSize: 11, fontWeight: '700', color: gold }}>
              {currT.addNewHabit?.includes('عادة') ? 'إضافة' : 'Add'}
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Input area — only visible when user explicitly opens it */}
      {isInputVisible && (
        <View
          style={{
            backgroundColor: inputBg,
            borderRadius: 12,
            borderWidth: 1.5,
            borderColor: gold + '60',
            paddingHorizontal: 12,
            paddingVertical: 8,
            marginBottom: 10,
            gap: 8,
          }}
        >
          <TextInput
            ref={inputRef}
            value={inputText}
            onChangeText={setInputText}
            placeholder={currT.intentionsPlaceholder}
            placeholderTextColor={isDarkMode ? '#52525b' : '#c4b8a8'}
            multiline
            scrollEnabled={false}
            returnKeyType="done"
            onSubmitEditing={handleSave}
            blurOnSubmit
            style={{
              fontSize: 13,
              color: textColor,
              minHeight: 36,
              maxHeight: 100,
              paddingTop: 4,
              paddingBottom: 4,
            }}
          />
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <TouchableOpacity
              onPress={handleCancel}
              style={{
                flex: 1, padding: 8, borderRadius: 8,
                borderWidth: 1, borderColor: border, alignItems: 'center',
              }}
            >
              <Text style={{ fontSize: 12, fontWeight: '600', color: subText }}>
                {currT.addNewHabit?.includes('عادة') ? 'إلغاء' : 'Cancel'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleSave}
              disabled={!inputText.trim()}
              style={{
                flex: 2, padding: 8, borderRadius: 8,
                backgroundColor: inputText.trim() ? gold : (isDarkMode ? '#3d3530' : '#e8e4de'),
                alignItems: 'center',
              }}
            >
              <Text style={{
                fontSize: 12, fontWeight: '700',
                color: inputText.trim() ? (isDarkMode ? '#1c1917' : '#fff') : subText,
              }}>
                {currT.addNewHabit?.includes('عادة') ? 'حفظ' : 'Save'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Intentions list */}
      {monthIntentions.length > 0 && (
        <View
          style={{
            backgroundColor: inputBg,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: border,
            overflow: 'hidden',
          }}
        >
          {monthIntentions.map((item, index) => (
            <View
              key={item.id}
              style={{
                flexDirection: 'row',
                alignItems: 'flex-start',
                paddingHorizontal: 12,
                paddingVertical: 10,
                borderBottomWidth: index < monthIntentions.length - 1 ? 1 : 0,
                borderBottomColor: border,
                gap: 8,
              }}
            >
              {/* Gold dot */}
              <View
                style={{
                  width: 6, height: 6, borderRadius: 3,
                  backgroundColor: gold, marginTop: 5, flexShrink: 0,
                }}
              />
              {/* Text + date */}
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 13, color: textColor, lineHeight: 20 }}>
                  {item.text}
                </Text>
                {item.date ? (
                  <Text style={{ fontSize: 10, color: subText, marginTop: 2 }}>
                    {item.date}
                  </Text>
                ) : null}
              </View>
              {/* Delete */}
              <TouchableOpacity
                onPress={() => deleteIntention(item.id)}
                activeOpacity={0.7}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              >
                <Trash2 size={13} color={isDarkMode ? '#57534e' : '#c4b8a8'} />
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}

      {/* Empty state */}
      {monthIntentions.length === 0 && !isInputVisible && (
        <TouchableOpacity onPress={handleShowInput} activeOpacity={0.7}>
          <Text style={{ fontSize: 11, color: subText, textAlign: 'center', paddingVertical: 4 }}>
            {currT.intentionsPlaceholder}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default IntentionsSection;
