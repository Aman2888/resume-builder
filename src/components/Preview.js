import { Box, Typography, Divider, Chip } from '@mui/material';
import { modern, classic, creative } from '../themes';

const themes = { modern, classic, creative };

export default function ResumePreview({ data = {}, themeKey = 'modern', customStyles = {}, handleEditClick }) {
  const theme = themes[themeKey] || themes.modern;
  const { typography: t, palette: p, spacing: s, border: b, layout } = theme;

  const personal = data.personal || {};
  const experience = data.experience || [];
  const education = data.education || [];
  const skills = data.skills || [];
  const sectionStyle = {
    pageBreakInside: 'avoid',
    mb: s.section,
    borderBottom: t.section.underline ? `2px solid ${t.section.color}` : 'none',
    pb: t.section.underline ? 1 : 0
  };

  const getAlign = (baseAlign) => layout === 'grid' ? 'center' : baseAlign || 'left';

  const editableTypography = (key, props, children) => {
    const custom = customStyles[key] || {};
    const isListItem = !!custom.listStyleType;
    const isOval = custom.oval === true;

    return (
      <Typography
        {...props}
        component={isListItem ? 'li' : isOval ? 'span' : 'p'}
        sx={{
          ...props.sx,
          ...custom,
          cursor: 'pointer',
          userSelect: 'none',
          // ----- NEW OVAL SHAPE -----
          ...(isOval && {
            display: 'inline-block',
            px: 1.5,
            py: 0.5,
            borderRadius: 9999,
            bgcolor: custom.backgroundColor || p.accent + '33',
            color: custom.color || p.text,
            fontWeight: 600,
          }),
          '&:hover': {
            color: custom['&:hover']?.color || undefined,
            backgroundColor: custom['&:hover']?.backgroundColor || undefined,
            borderColor: custom['&:hover']?.borderColor || undefined,
          },
          ...(custom.margin && { margin: custom.margin }),
          ...(custom.padding && { padding: custom.padding }),
        }}
        onClick={() => handleEditClick(key)}
      >
        {isListItem && <Box component="span" sx={{ ml: 2 }} />}
        {children}
      </Typography>
    );
  };


  return (
    <Box
      sx={{
        p: 4,
        backgroundColor: p.paper,
        color: p.text,
        minHeight: "100vh",
        fontFamily: t.fontFamily,
        boxShadow: layout === 'grid' ? '0 4px 20px rgba(255,64,129,0.2)' : '0 0 20px rgba(0,0,0,0.1)',
      }}
      id="resume-preview"
    >
      {/* Header */}
      <Box textAlign={getAlign(t.name.align)} mb={s.section}>
        {editableTypography('personal.name', {
          sx: {
            fontSize: t.name.size,
            fontWeight: t.name.weight,
            letterSpacing: t.name.letterSpacing || 0,
            color: p.primary
          }
        }, personal.name || "Your Name")}

        {editableTypography('personal.title', {
          sx: {
            fontSize: t.title.size,
            fontWeight: t.title.weight,
            color: p.secondary,
            mt: 1
          }
        }, personal.title || "Profession")}

        <Box mt={2} display="flex" justifyContent={getAlign(t.name.align)} flexWrap="wrap" gap={1}>
          {personal.email && <Chip label={personal.email} sx={{ bgcolor: p.accent + "33", color: p.text }} />}
          {personal.phone && <Chip label={personal.phone} sx={{ bgcolor: p.accent + "33", color: p.text }} />}
          {personal.location && <Chip label={personal.location} sx={{ bgcolor: p.accent + "33", color: p.text }} />}
        </Box>
      </Box>

      <Divider sx={{ my: s.section, borderColor: p.border }} />

      {/* Summary */}
      {personal.summary && (
        <Box sx={sectionStyle}>
          {editableTypography('summary.section', {
            sx: { ...t.section, color: t.section.color, textAlign: getAlign() }
          }, "Summary")}

          {editableTypography('personal.summary', {
            sx: { ...t.body, mt: 1, textAlign: getAlign() }
          }, personal.summary)}
        </Box>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <Box sx={sectionStyle}>
          {editableTypography('experience.section', {
            sx: { ...t.section, color: t.section.color, textAlign: getAlign() }
          }, "Experience")}

          {experience.map((exp, i) => (
            <Box key={i} mt={s.item} textAlign={getAlign()}>
              {editableTypography(`experience.${i}.jobTitle`, {
                sx: { fontWeight: 600, fontSize: t.body.size }
              }, exp.jobTitle || "Job Title")}

              {editableTypography(`experience.${i}.company`, {
                sx: { ...t.small, fontStyle: 'italic' }
              }, `${exp.company} | ${exp.startDate} - ${exp.endDate || "Present"}`)}

              {editableTypography(`experience.${i}.description`, {
                sx: { ...t.body, mt: 0.5 }
              }, exp.description)}
            </Box>
          ))}
        </Box>
      )}

      {/* Education */}
      {education.length > 0 && (
        <Box sx={sectionStyle}>
          {editableTypography('education.section', {
            sx: { ...t.section, color: t.section.color, mb: 2, textAlign: getAlign() }
          }, "Education")}

          {education.map((edu, i) => (
            <Box key={i} mt={s.item} textAlign={getAlign()}>
              {editableTypography(`education.${i}.degree`, {
                sx: { fontWeight: 600, fontSize: t.body.size }
              }, edu.degree)}

              {editableTypography(`education.${i}.institution`, {
                sx: t.small
              }, `${edu.institution} | ${edu.year}`)}
            </Box>
          ))}
        </Box>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <Box textAlign={getAlign()}>
          {editableTypography('skills.section', {
            sx: { ...t.section, color: t.section.color, mb: 3 }
          }, "Skills")}

          <Box display="flex" flexWrap="wrap" gap={1} justifyContent={getAlign() === 'center' ? 'center' : 'flex-start'}
            mb={4}
            mt={2}>
            {skills.map((skill, i) => (
              <Chip
                key={i}
                label={skill}
                color={theme.chip.color}
                variant={theme.chip.variant}
                sx={{
                  bgcolor: theme.chip.bg || undefined,
                  color: theme.chip.text || undefined,
                  fontWeight: 600,
                  ...customStyles[`skills.${i}`]
                }}
                onClick={() => handleEditClick(`skills.${i}`)}
              />
            ))}
          </Box>
        </Box>
      )}
      {/* === PROJECTS === */}
      {data.projects?.length > 0 && (
        <Box sx={sectionStyle}>
          {editableTypography('projects.section', {
            sx: { ...t.section, color: t.section.color, mb: 3, textAlign: getAlign() }
          }, "Projects")}

          {data.projects.map((proj, i) => (
            <Box key={i} mt={s.item} textAlign={getAlign()}>
              {editableTypography(`projects.${i}.title`, {
                sx: { fontWeight: 600, fontSize: t.body.size }
              }, proj.title || "Project Title")}

              {proj.link && (
                <Typography
                  variant="body2"
                  sx={{ color: p.primary, textDecoration: 'underline', cursor: 'pointer' }}
                  onClick={() => window.open(proj.link, '_blank')}
                >
                  {proj.link}
                </Typography>
              )}

              {editableTypography(`projects.${i}.description`, {
                sx: { ...t.body, mt: 0.5 }
              }, proj.description)}
            </Box>
          ))}
        </Box>
      )}

      {/* === COURSES === */}
      {data.courses?.length > 0 && (
        <Box textAlign={getAlign()}>
          {editableTypography('courses.section', {
            sx: { ...t.section, color: t.section.color, mb: 3 }
          }, "Courses")}

          <Box display="flex" flexWrap="wrap" gap={1} justifyContent={getAlign() === 'center' ? 'center' : 'flex-start'}
            mb={4}
            mt={2}>
            {data.courses.map((course, i) => (
              <Chip
                key={i}
                label={course}
                color={theme.chip.color}
                variant={theme.chip.variant}
                sx={{
                  bgcolor: theme.chip.bg || undefined,
                  color: theme.chip.text || undefined,
                  fontWeight: 500,
                  ...customStyles[`courses.${i}`]
                }}
                onClick={() => handleEditClick(`courses.${i}`)}
              />
            ))}
          </Box>
        </Box>
      )}

      {/* === LANGUAGES === */}
      {data.languages?.length > 0 && (
        <Box sx={sectionStyle}>
          {editableTypography('languages.section', {
            sx: { ...t.section, color: t.section.color, mb: 3, textAlign: getAlign() }
          }, "Languages")}

          {data.languages.map((lang, i) => (
            <Box key={i} display="flex" justifyContent="space-between" mt={1}>
              {editableTypography(`languages.${i}.name`, {
                sx: { fontWeight: 600 }
              }, lang.name)}

              {editableTypography(`languages.${i}.level`, {
                sx: { ...t.small, color: p.secondary }
              }, lang.level)}
            </Box>
          ))}
        </Box>
      )}

      {/* === REFERENCES === */}
      {data.references?.length > 0 && (
        <Box sx={sectionStyle}>
          {editableTypography('references.section', {
            sx: { ...t.section, color: t.section.color, mb: 2, textAlign: getAlign() }
          }, "References")}

          {data.references.map((ref, i) => (
            <Box key={i} mt={s.item} textAlign={getAlign()}>
              {editableTypography(`references.${i}.name`, {
                sx: { fontWeight: 600, fontSize: t.body.size }
              }, ref.name)}

              {editableTypography(`references.${i}.position`, {
                sx: t.small
              }, ref.position)}

              {ref.contact && (
                <Typography variant="body2" sx={{ ...t.small, color: p.secondary }}>
                  {ref.contact}
                </Typography>
              )}
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
}