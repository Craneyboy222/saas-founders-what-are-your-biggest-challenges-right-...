import React from 'react';
import { TimePicker } from 'antd';
import 'antd/dist/antd.css';

interface TimePickerProps {
  value: moment.Moment | null;
  onChange: (time: moment.Moment | null) => void;
  className?: string;
}

const CustomTimePicker: React.FC<TimePickerProps> = ({ value, onChange, className }) => (
  <div className={className} aria-label="Time Picker">
    <TimePicker
      value={value}
      onChange={onChange}
      use12Hours
      format="h:mm a"
      className="p-2 border rounded"
    />
  </div>
);

export default CustomTimePicker;