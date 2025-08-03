import { styled } from '@stitches/react'
import React from 'react'

export interface ButtonProps extends React.ComponentProps<'button'> {
	label: string
}

export function Button(props: ButtonProps) {
	const { label, ...rest } = props

	return <StyledButton {...rest}>{label}</StyledButton>
}

const StyledButton = styled('button', {
	backgroundColor: 'SteelBlue',
	color: '#ffffff',
	border: 'none',
	borderRadius: '9999px',
	fontSize: '14px',
	padding: '10px 15px',
	fontFamily: 'sans-serif',
	'&:hover': {
		backgroundColor: 'LightBlue',
	},
})
