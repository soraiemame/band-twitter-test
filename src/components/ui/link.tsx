import { Link as RouterLink, LinkProps as RouterLinkProps } from 'react-router-dom'
import React from 'react'

export interface LinkProps extends Omit<RouterLinkProps, 'to'> {
    href: string;
}

export const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(({ href, ...props }, ref) => {
    return <RouterLink to={href} ref={ref} {...props} />
})
Link.displayName = "Link"
export default Link
