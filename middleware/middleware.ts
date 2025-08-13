'use server'
import { NextFetchEvent, NextMiddleware, NextRequest, NextResponse } from 'next/server';

type MiddlewareFactory = (middleware: NextMiddleware) => NextMiddleware

export default class Middleware {

	// Middleware to rewrite the root URL ("/") to "/main/button"
	redirectToMain = (middleware: NextMiddleware) => {
		return async (request: NextRequest, event: NextFetchEvent) => {
			const { pathname } = request.nextUrl;

			// Check if the user is at the root ("/")
			if (pathname === '/') {
				// Rewrite to "/main/button"
				const url = `/main/button`;
				return NextResponse.redirect(new URL(url, request.url));
			}

			// If not the root, allow the request to proceed
			return middleware(request, event);
		}
	}

	// Method to chain multiple middlewares if needed
	chain = (factories: MiddlewareFactory[], index: number = 0): NextMiddleware => {
		// Get the current middleware factory at the given index
		const current = factories[index];

		// Check whether the current middleware is valid (not null)
		if (!!current) {
			// Recursively chain the next middleware
			const next = this.chain(factories, index + 1);
			// Return the current middleware, passing the next middleware as its argument
			return current(next);
		}

		// If there are no more middlewares, return a middleware that allows the request to proceed
		return () => NextResponse.next();
	}
}