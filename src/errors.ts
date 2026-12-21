/** Thrown when Sessionize answers with an error status or a non-JSON body. */
export class SessionizeError extends Error {
  override readonly name = 'SessionizeError';
  /** HTTP status code of the response. */
  readonly status: number;
  /** The requested URL. It contains your API key. */
  readonly url: string;

  constructor(
    message: string,
    details: { status: number; url: string; cause?: unknown },
  ) {
    super(
      message,
      details.cause === undefined ? undefined : { cause: details.cause },
    );
    this.status = details.status;
    this.url = details.url;
  }
}
