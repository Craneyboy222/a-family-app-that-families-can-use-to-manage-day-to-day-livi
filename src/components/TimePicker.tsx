import React from 'react';
import { TimePicker } from 'antd';
import 'antd/dist/antd.css';

interface TimePickerProps {
  value: moment.Moment;
  onChange: (time: moment.Moment) => void;
}

const CustomTimePicker: React.FC<TimePickerProps> = ({ value, onChange }) => {
  return (
    <TimePicker
      value={value}
      onChange={onChange}
      format="HH:mm"
      aria-label="Time picker"
    />
  );
};

export default CustomTimePicker;
