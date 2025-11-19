import { useForm, useFieldArray } from "react-hook-form";
import { TextField, Button, Box, IconButton, Stack } from "@mui/material";
import { Add, Delete } from "@mui/icons-material";

export default function ResumeForm({ onSubmit, initialData }) {
  const { register, control, handleSubmit } = useForm({
    defaultValues: {
      ...initialData,
      customStyles: initialData.customStyles || {},
      projects: initialData.projects || [],
      courses: initialData.courses || [],
      languages: initialData.languages || [],
      references: initialData.references || [],
    }
  });

  // Existing Field Arrays
  const { fields: expFields, append: appendExp, remove: removeExp } = useFieldArray({ control, name: "experience" });
  const { fields: eduFields, append: appendEdu, remove: removeEdu } = useFieldArray({ control, name: "education" });
  const { fields: skillFields, append: appendSkill, remove: removeSkill } = useFieldArray({ control, name: "skills" });

  // New Field Arrays
  const { fields: projectFields, append: appendProject, remove: removeProject } = useFieldArray({ control, name: "projects" });
  const { fields: courseFields, append: appendCourse, remove: removeCourse } = useFieldArray({ control, name: "courses" });
  const { fields: langFields, append: appendLang, remove: removeLang } = useFieldArray({ control, name: "languages" });
  const { fields: refFields, append: appendRef, remove: removeRef } = useFieldArray({ control, name: "references" });

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ p: 3 }}>
      {/* === PERSONAL INFO === */}
      <Stack spacing={2} mb={2}>
        <TextField label="Full Name" {...register("personal.name")} fullWidth />
        <TextField label="Professional Title" {...register("personal.title")} fullWidth />
        <TextField label="Email" {...register("personal.email")} fullWidth />
        <TextField label="Phone" {...register("personal.phone")} fullWidth />
        <TextField label="Location" {...register("personal.location")} fullWidth />
        <TextField label="Summary" {...register("personal.summary")} multiline rows={3} fullWidth />
      </Stack>

      {/* === EXPERIENCE === */}
      <Box mb={2}>
        <Stack direction="row" justifyContent="space-between" mb={2}>
          <h3>Experience</h3>
          <Button onClick={() => appendExp({ jobTitle: "", company: "", startDate: "", endDate: "", description: "" })}>
            <Add /> Add
          </Button>
        </Stack>
        {expFields.map((field, index) => (
          <Box key={field.id} sx={{ border: "1px solid #ddd", p: 2, borderRadius: 2, mb: 2 }}>
            <TextField label="Job Title" {...register(`experience.${index}.jobTitle`)} fullWidth sx={{ mb: 1 }} />
            <TextField label="Company" {...register(`experience.${index}.company`)} fullWidth sx={{ mb: 1 }} />
            <Stack direction="row" spacing={1}>
              <TextField label="Start Date" {...register(`experience.${index}.startDate`)} />
              <TextField label="End Date" {...register(`experience.${index}.endDate`)} />
            </Stack>
            <TextField label="Description" {...register(`experience.${index}.description`)} multiline rows={2} fullWidth sx={{ mt: 1 }} />
            <IconButton onClick={() => removeExp(index)} color="error"><Delete /></IconButton>
          </Box>
        ))}
      </Box>

      {/* === EDUCATION === */}
      <Box mb={2}>
        <Stack direction="row" justifyContent="space-between" mb={2}>
          <h3>Education</h3>
          <Button onClick={() => appendEdu({ degree: "", institution: "", year: "" })}>
            <Add /> Add
          </Button>
        </Stack>
        {eduFields.map((field, index) => (
          <Box key={field.id} sx={{ border: "1px solid #ddd", p: 2, borderRadius: 2, mb: 2 }}>
            <TextField label="Degree" {...register(`education.${index}.degree`)} fullWidth sx={{ mb: 1 }} />
            <TextField label="Institution" {...register(`education.${index}.institution`)} fullWidth sx={{ mb: 1 }} />
            <TextField label="Year" {...register(`education.${index}.year`)} fullWidth />
            <IconButton onClick={() => removeEdu(index)} color="error"><Delete /></IconButton>
          </Box>
        ))}
      </Box>

      {/* === SKILLS === */}
      <Box mb={2}>
        <Stack direction="row" justifyContent="space-between" mb={2}>
          <h3>Skills</h3>
          <Button onClick={() => appendSkill("")}>Add Skill</Button>
        </Stack>
        <Stack direction="row" flexWrap="wrap" gap={1}>
          {skillFields.map((field, index) => (
            <Box key={field.id} sx={{ display: "flex", alignItems: "center" }}>
              <TextField size="small" {...register(`skills.${index}`)} placeholder="Skill" sx={{ width: 150 }} />
              <IconButton onClick={() => removeSkill(index)} color="error"><Delete /></IconButton>
            </Box>
          ))}
        </Stack>
      </Box>

      {/* === PROJECTS === */}
      <Box mb={2}>
        <Stack direction="row" justifyContent="space-between" mb={2}>
          <h3>Projects</h3>
          <Button onClick={() => appendProject({ title: "", link: "", description: "" })}>
            <Add /> Add Project
          </Button>
        </Stack>
        {projectFields.map((field, index) => (
          <Box key={field.id} sx={{ border: "1px solid #ddd", p: 2, borderRadius: 2, mb: 2 }}>
            <TextField label="Project Title" {...register(`projects.${index}.title`)} fullWidth sx={{ mb: 1 }} />
            <TextField label="Project Link (optional)" {...register(`projects.${index}.link`)} fullWidth sx={{ mb: 1 }} />
            <TextField label="Description" {...register(`projects.${index}.description`)} multiline rows={2} fullWidth />
            <IconButton onClick={() => removeProject(index)} color="error"><Delete /></IconButton>
          </Box>
        ))}
      </Box>

      {/* === COURSES === */}
      <Box mb={2}>
        <Stack direction="row" justifyContent="space-between" mb={2}>
          <h3>Courses</h3>
          <Button onClick={() => appendCourse("")}>Add Course</Button>
        </Stack>
        <Stack direction="row" flexWrap="wrap" gap={1}>
          {courseFields.map((field, index) => (
            <Box key={field.id} sx={{ display: "flex", alignItems: "center" }}>
              <TextField size="small" {...register(`courses.${index}`)} placeholder="Course Name" sx={{ width: 180 }} />
              <IconButton onClick={() => removeCourse(index)} color="error"><Delete /></IconButton>
            </Box>
          ))}
        </Stack>
      </Box>

      {/* === LANGUAGES === */}
      <Box mb={2}>
        <Stack direction="row" justifyContent="space-between" mb={2}>
          <h3>Languages</h3>
          <Button onClick={() => appendLang({ name: "", level: "" })}>Add Language</Button>
        </Stack>
        {langFields.map((field, index) => (
          <Box key={field.id} sx={{ display: "flex", gap: 1, alignItems: "center", mb: 1 }}>
            <TextField size="small" {...register(`languages.${index}.name`)} placeholder="Language" sx={{ width: 120 }} />
            <TextField size="small" {...register(`languages.${index}.level`)} placeholder="Level (e.g. Fluent)" sx={{ width: 140 }} />
            <IconButton onClick={() => removeLang(index)} color="error"><Delete /></IconButton>
          </Box>
        ))}
      </Box>

      {/* === REFERENCES === */}
      <Box mb={2}>
        <Stack direction="row" justifyContent="space-between" mb={2}>
          <h3>References</h3>
          <Button onClick={() => appendRef({ name: "", position: "", contact: "" })}>
            <Add /> Add Reference
          </Button>
        </Stack>
        {refFields.map((field, index) => (
          <Box key={field.id} sx={{ border: "1px solid #ddd", p: 2, borderRadius: 2, mb: 2 }}>
            <TextField label="Name" {...register(`references.${index}.name`)} fullWidth sx={{ mb: 1 }} />
            <TextField label="Position/Company" {...register(`references.${index}.position`)} fullWidth sx={{ mb: 1 }} />
            <TextField label="Email/Phone" {...register(`references.${index}.contact`)} fullWidth />
            <IconButton onClick={() => removeRef(index)} color="error"><Delete /></IconButton>
          </Box>
        ))}
      </Box>

      <Button type="submit" variant="contained" fullWidth size="large">
        Update Preview
      </Button>
    </Box>
  );
}