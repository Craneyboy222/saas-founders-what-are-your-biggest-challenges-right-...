import React from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

interface DatePickerProps {
  selected: Date | null;
  onChange: (date: Date | null) => void;
  className?: string;
}

const CustomDatePicker: React.FC<DatePickerProps> = ({ selected, onChange, className }) => (
  <div className={className} aria-label="Date Picker">
    <DatePicker
      selected={selected}
      onChange={onChange}
      className="p-2 border rounded"
    />
  </div>
);

export default CustomDatePicker;