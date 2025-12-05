const customFields = [
  {
    id: 'cf-1',
    label: 'Gender',
    key: 'gender',
    type: 'dropdown',
    required: true,
    options: ['Male', 'Female', 'Other']
  },
  {
    id: 'cf-2',
    label: 'Date of Birth',
    key: 'dob',
    type: 'date',
    required: true
  },
  {
    id: 'cf-3',
    label: 'Is Active',
    key: 'isActive',
    type: 'checkbox',
    required: false
  },
  {
    id: 'cf-4',
    label: 'Profile Bio',
    key: 'bio',
    type: 'textarea',
    required: false
  }
]

export default customFields
