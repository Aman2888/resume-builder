import { Select, MenuItem, FormControl, InputLabel, Box } from '@mui/material';
import { modern, classic, creative } from '../themes';

const themes = { modern, classic, creative };

export default function ThemeSelector({ selectedTheme, setSelectedTheme }) {
  return (
    <FormControl fullWidth size="small">
      <InputLabel>Choose Theme</InputLabel>
      <Select
        value={selectedTheme}
        label="Choose Theme"
        onChange={(e) => setSelectedTheme(e.target.value)}
        sx={{ fontWeight: 600 }}
      >
        {Object.entries(themes).map(([key, th]) => (
          <MenuItem key={key} value={key}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box sx={{ width: 10, height: 10, bgcolor: th.palette.primary, borderRadius: '50%' }} />
              {th.name}
            </Box>
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}